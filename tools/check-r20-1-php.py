"""Verify the exact stored output of autonomous PHP examples. Run from the project root."""
import json
import pathlib
import subprocess
import tempfile
source = pathlib.Path('src/app/data/dwcs.questions.ts').read_text(encoding='utf-8')
bank = json.loads(source[source.index('= [') + 2:source.rindex(']') + 1])
count = 0
for question in bank:
    if 'expectedOutput' not in question:
        continue
    with tempfile.TemporaryDirectory() as folder:
        file = pathlib.Path(folder) / 'example.php'
        file.write_text(question['code'], encoding='utf-8')
        result = subprocess.run(['php', '-d', 'display_errors=1', '-d', 'log_errors=0', str(file)], capture_output=True, text=True, timeout=4)
        assert result.returncode == 0 and not result.stderr and result.stdout == question['expectedOutput'], (question['id'], result.stdout, result.stderr, question['expectedOutput'])
        count += 1
print(f'PHP: {count} fragmentos con salida exacta, sin errores ni advertencias.')
