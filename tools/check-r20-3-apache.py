"""Optional local integration check for the isolated Apache examples (Linux with Apache 2.4).
Does not change /etc/apache2. Uses an ephemeral localhost port and temporary files.
"""
import base64, http.client, os, pathlib, shutil, socket, subprocess, tempfile, time
apache=shutil.which('apache2')
assert apache, 'Apache 2.4 required'
modules=pathlib.Path('/usr/lib/apache2/modules')
needed={'mpm_prefork':'mpm_prefork','authn_core':'authn_core','authz_core':'authz_core','authz_host':'authz_host','authz_user':'authz_user','auth_basic':'auth_basic','authn_file':'authn_file','alias':'alias','dir':'dir','autoindex':'autoindex','mime':'mime','filter':'filter','deflate':'deflate','expires':'expires'}
with tempfile.TemporaryDirectory(prefix='estudio-apache-') as tmp:
    root=pathlib.Path(tmp);root.chmod(0o755)
    for name in ['www','www/ciclos','www/indices','www/privado','shared','www/listar','www/denegado','www/limit','www/except','www/local','www/auth']:
        (root/name).mkdir(exist_ok=True)
    for f,text in {'www/index.html':'home','www/ciclos/guia.txt':'guia','www/indices/index.html':'HTML','www/indices/index.php':'PHP','www/privado/archivo.txt':'private','shared/ficheiro1.txt':'shared','www/listar/guia.txt':'list','www/denegado/guia.txt':'no','www/local/privado.html':'private','www/archivo.bak':'backup','www/manual.old.pdf':'pdf','www/auth/index.html':'auth','www/limit/ok.txt':'limit','www/except/ok.txt':'except','www/ejemplo.json':'{"content":"'+('x'*3000)+'"}','www/image.png':'image'}.items(): (root/f).write_text(text)
    subprocess.run(['htpasswd','-bc',str(root/'users'),'ana','test-pass'],check=True,capture_output=True);subprocess.run(['htpasswd','-b',str(root/'users'),'luis','test-pass'],check=True,capture_output=True)
    (root/'users').chmod(0o644)
    with socket.socket() as s:s.bind(('127.0.0.1',0));port=s.getsockname()[1]
    user='www-data' if os.geteuid()==0 else __import__('getpass').getuser()
    group='www-data' if os.geteuid()==0 else __import__('grp').getgrgid(os.getgid()).gr_name
    conf=f'''ServerRoot "{root}"
PidFile "{root}/httpd.pid"
Listen 127.0.0.1:{port}
ServerName localhost
User {user}
Group {group}
ErrorLog "{root}/error.log"
'''+''.join(f'LoadModule {ident}_module {modules}/mod_{name}.so\n' for ident,name in needed.items())+f'''
TypesConfig /etc/mime.types
DocumentRoot "{root}/www"
<Directory "{root}">
    Require all granted
    Options -Indexes
    AllowOverride None
</Directory>
<Directory "{root}/www/indices">
    DirectoryIndex index.html index.php
</Directory>
<Directory "{root}/www/listar">
    Options +Indexes
</Directory>
<Directory "{root}/www/denegado">
    Options +Indexes
    Require all denied
</Directory>
<Directory "{root}/www/privado">
    Require all denied
</Directory>
<FilesMatch "\\.(bak|old)$">
    Require all denied
</FilesMatch>
<Directory "{root}/www/local">
    <Files "privado.html">
        Require all denied
    </Files>
</Directory>
<Directory "{root}/shared">
    Options +Indexes
    Require all granted
</Directory>
<Directory "{root}/www/limit">
    <Limit GET POST>
        Require all denied
    </Limit>
</Directory>
<Directory "{root}/www/except">
    <LimitExcept GET POST>
        Require all denied
    </LimitExcept>
</Directory>
<Directory "{root}/www/auth">
    AuthType Basic
    AuthName "Zone"
    AuthBasicProvider file
    AuthUserFile "{root}/users"
    Require user ana
</Directory>
Alias /recurso/ "{root}/shared/"
Redirect /antigo https://servidor/novo
<Location /oculto>
    Require all denied
</Location>
Alias /oculto/ "{root}/shared/"
ExpiresActive On
ExpiresByType image/png "access plus 1 month"
ExpiresByType application/json "access plus 1 day"
AddOutputFilterByType DEFLATE application/json
<VirtualHost 127.0.0.1:{port}>
    ServerName web1.test
    DocumentRoot "{root}/www"
    Alias /compartido/ "{root}/shared/"
    <Directory "{root}/shared">
        Options -Indexes
        Require all granted
    </Directory>
</VirtualHost>
<VirtualHost 127.0.0.1:{port}>
    ServerName web2.test
    DocumentRoot "{root}/www"
    Alias /compartido/ "{root}/shared/"
</VirtualHost>
'''
    path=root/'apache.conf';path.write_text(conf)
    subprocess.run([apache,'-t','-f',str(path)],check=True,capture_output=True)
    process=subprocess.Popen([apache,'-f',str(path),'-DFOREGROUND'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True)
    def req(path,host='web1.test',method='GET',headers=None):
        conn=http.client.HTTPConnection('127.0.0.1',port,timeout=2)
        try:
            conn.request(method,path,headers={'Host':host,**(headers or {})});res=conn.getresponse();return res.status,res.read(),dict((k.lower(),v) for k,v in res.getheaders())
        finally:conn.close()
    def expect(path,status,**kw):
        got=req(path,**kw);assert got[0]==status,(path,status,got[0]);return got
    try:
        for attempt in range(50):
            try: expect('/index.html',200);break
            except (OSError, http.client.HTTPException): time.sleep(.1)
        else:raise RuntimeError('Isolated server did not start')
        expect('/ciclos/',403);assert expect('/ciclos/guia.txt',200)[1]==b'guia'
        assert expect('/indices/',200)[1]==b'HTML'
        expect('/listar/',200);expect('/denegado/',403);expect('/denegado/guia.txt',403);expect('/privado/archivo.txt',403)
        expect('/archivo.bak',403);expect('/manual.old.pdf',200);expect('/local/privado.html',403)
        expect('/compartido/',403);expect('/compartido/',200,host='web2.test');expect('/compartido/ficheiro1.txt',200);expect('/compartido/ficheiro1.txt',200,host='web2.test')
        expect('/recurso/ficheiro1.txt',200);assert expect('/antigo',302)[2]['location']=='https://servidor/novo';expect('/oculto/ficheiro1.txt',403)
        expect('/limit/ok.txt',403);expect('/limit/ok.txt',403,method='POST');expect('/limit/ok.txt',403,method='HEAD');expect('/except/ok.txt',403,method='PUT');expect('/except/ok.txt',200)
        expect('/auth/',401)
        auth=lambda u:{'Authorization':'Basic '+base64.b64encode((u+':test-pass').encode()).decode()}
        expect('/auth/',200,headers=auth('ana'));assert req('/auth/',headers=auth('luis'))[0] in (401,403)
        js=expect('/ejemplo.json',200,headers={'Accept-Encoding':'gzip'})[2];png=expect('/image.png',200)[2]
        assert js['content-encoding']=='gzip';assert 'max-age=86400' in js['cache-control'];assert int(png['cache-control'].split('max-age=')[1])>86400
        print('Apache real: Indexes, DirectoryIndex, Directory, Files, FilesMatch, Location, VirtualHost, Alias, Redirect, Limit/LimitExcept, Basic, compresión y expiración verificados.')
    finally:
        process.terminate()
        try:process.wait(timeout=5)
        except subprocess.TimeoutExpired:process.kill();process.wait()
