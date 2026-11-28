import json,pathlib,tempfile,subprocess,urllib.request,urllib.parse,http.cookiejar,socket,time
s=pathlib.Path('src/app/data/dwcs.questions.ts').read_text(encoding='utf-8');bank={q['id']:q for q in json.loads(s[s.index('= [')+2:s.rindex(']')+1])}
def code(id):return bank['DWCS-R20-'+id]['code']
with tempfile.TemporaryDirectory() as d:
 p=pathlib.Path(d);(p/'sessions').mkdir();
 for name,id in [('form.php','U2-123'),('cookie.php','U3-019'),('delete.php','U3-021'),('counter.php','U3-031'),('unset-new.php','U3-034'),('unset-prev.php','U3-075'),('role.php','U3-060')]: (p/name).write_text(code(id))
 (p/'seed.php').write_text("<?php\nsession_start();\n$_SESSION = ['id_usuario'=>7,'rol'=>'usuario','usuario'=>'Ana','idioma'=>'gl','cesta'=>[3,5]];")
 (p/'inspect.php').write_text("<?php\nsession_start();\necho json_encode($_SESSION);")
 (p/'privada.php').write_text('PRIVADA');(p/'login.php').write_text('LOGIN');
 (p/'usuarios.json').write_text('[{"usuario":"Ana"}]');(p/'json.php').write_text(code('U3-051')+"\nvar_dump(buscar('Nadie'));\necho json_encode(buscar('Ana'));")
 with socket.socket() as sock: sock.bind(('127.0.0.1',0)); port=sock.getsockname()[1]
 with open(p/'log','w+') as log:
  server=subprocess.Popen(['php','-d','display_errors=1','-d','session.save_path='+str(p/'sessions'),'-S',f'127.0.0.1:{port}','-t',d],stdout=log,stderr=log)
  try:
   for _ in range(40):
    try:
     with socket.create_connection(('127.0.0.1',port),timeout=.1):break
    except OSError:time.sleep(.05)
   base=f'http://127.0.0.1:{port}/'
   def client():return urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
   c=client()
   def get(path, data=None, c=c):
    with c.open(base+path, data=urllib.parse.urlencode(data).encode() if data is not None else None,timeout=3) as r:return r.read().decode(),r.geturl()
   assert get('form.php',{'cantidad':'3','precio':'8'})[0]=='24';assert get('form.php?cantidad=3&precio=8')[0]==''
   assert get('cookie.php')[0]=='sin cookie';assert get('cookie.php')[0]=='gl'
   assert [get('counter.php')[0] for _ in range(3)]==['1','2','3']
   c2=client();get('unset-new.php',c=c2);assert json.loads(get('inspect.php',c=c2)[0])=={'usuario':'Ana'}
   get('seed.php');get('unset-prev.php');data=json.loads(get('inspect.php')[0]);assert data['usuario']=='Ana' and data['idioma']=='gl' and 'cesta' not in data
   assert get('role.php')[1]==base+'privada.php';assert get('role.php',c=client())[1]==base+'login.php'
   assert get('json.php')[0]=='NULL\n{"usuario":"Ana"}'
   print('7 escenarios HTTP reales: GET/POST, ciclo de cookie, contador de sesión, eliminación de variables (nueva y previa), redirección por rol y JSON.')
  finally:server.terminate();server.wait(timeout=5)
