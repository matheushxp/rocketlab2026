import zipfile
import os

# Change to backend directory
os.chdir(r'C:\Users\matheus.xpereira\Desktop\pyt\rocketlab2026\backend')

# Open ZIP file
with zipfile.ZipFile('Banco de Dados da Atividade-20260414T114545Z-3-001.zip', 'r') as z:
    names = z.namelist()

    # Find image files
    image_extensions = ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp', '.bmp']
    images = [n for n in names if any(n.lower().endswith(ext) for ext in image_extensions)]

    print('Imagens encontradas no ZIP:')
    if images:
        for img in images[:20]:  # Show first 20
            print(f'  {img}')
        if len(images) > 20:
            print(f'  ... e mais {len(images) - 20} imagens')
    else:
        print('  Nenhuma imagem encontrada')

    print(f'Total de imagens: {len(images)}')

    # Show all files for context
    print('\nPrimeiros 50 arquivos no ZIP:')
    for name in names[:50]:
        print(f'  {name}')

    print(f'\nTotal de arquivos: {len(names)}')