import zipfile
from pathlib import Path

zip_path = Path('Banco de Dados da Atividade-20260414T114545Z-3-001.zip')
if not zip_path.exists():
    raise FileNotFoundError(f'ZIP not found: {zip_path}')

with zipfile.ZipFile(zip_path, 'r') as z:
    db_files = [name for name in z.namelist() if name.lower().endswith(('.db', '.sqlite', '.sqlite3'))]
    print('ZIP contents:', z.namelist())
    if not db_files:
        print('No database file found inside ZIP.')
    for name in db_files:
        z.extract(name, '.')
        print('Extracted:', name)
