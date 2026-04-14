import csv
from datetime import datetime
from pathlib import Path
import zipfile

from app.database import SessionLocal, engine
from app.models import Consumidor, Produto, Vendedor, Pedido, ItemPedido, AvaliacaoPedido
from sqlalchemy import delete
from app.database import Base

ROOT = Path(__file__).parent
ZIP_FILE = ROOT / 'Banco de Dados da Atividade-20260414T114545Z-3-001.zip'
DATA_PREFIX = 'Banco de Dados da Atividade/'

DATE_FORMAT = '%Y-%m-%d'
DATETIME_FORMAT = '%Y-%m-%d %H:%M:%S'


def parse_datetime(value: str):
    if value is None or value.strip() == '':
        return None
    return datetime.strptime(value, DATETIME_FORMAT)


def parse_date(value: str):
    if value is None or value.strip() == '':
        return None
    return datetime.strptime(value, DATE_FORMAT).date()


def parse_float(value: str):
    if value is None or value.strip() == '':
        return None
    return float(value)


def read_csv_from_zip(zip_obj, name):
    f = zip_obj.open(DATA_PREFIX + name)
    reader = csv.DictReader((line.decode('utf-8') for line in f))
    return reader, f


def main():
    Base.metadata.create_all(engine)
    session = SessionLocal()
    try:
        session.execute(delete(AvaliacaoPedido))
        session.execute(delete(ItemPedido))
        session.execute(delete(Pedido))
        session.execute(delete(Vendedor))
        session.execute(delete(Produto))
        session.execute(delete(Consumidor))
        session.commit()

        with zipfile.ZipFile(ZIP_FILE, 'r') as z:
            reader, f = read_csv_from_zip(z, 'dim_produtos.csv')
            try:
                for row in reader:
                    session.add(Produto(
                        id_produto=row['id_produto'],
                        nome_produto=row['nome_produto'],
                        categoria_produto=row['categoria_produto'],
                        peso_produto_gramas=parse_float(row['peso_produto_gramas']),
                        comprimento_centimetros=parse_float(row['comprimento_centimetros']),
                        altura_centimetros=parse_float(row['altura_centimetros']),
                        largura_centimetros=parse_float(row['largura_centimetros']),
                    ))
            finally:
                f.close()

            reader, f = read_csv_from_zip(z, 'dim_consumidores.csv')
            try:
                for row in reader:
                    session.add(Consumidor(
                        id_consumidor=row['id_consumidor'],
                        prefixo_cep=row['prefixo_cep'],
                        nome_consumidor=row['nome_consumidor'],
                        cidade=row['cidade'],
                        estado=row['estado'],
                    ))
            finally:
                f.close()

            reader, f = read_csv_from_zip(z, 'dim_vendedores.csv')
            try:
                for row in reader:
                    session.add(Vendedor(
                        id_vendedor=row['id_vendedor'],
                        nome_vendedor=row['nome_vendedor'],
                        prefixo_cep=row['prefixo_cep'],
                        cidade=row['cidade'],
                        estado=row['estado'],
                    ))
            finally:
                f.close()

            session.commit()
            print('Dimensions committed. Loading facts...')

            reader, f = read_csv_from_zip(z, 'fat_pedidos.csv')
            try:
                count = 0
                for row in reader:
                    session.add(Pedido(
                        id_pedido=row['id_pedido'],
                        id_consumidor=row['id_consumidor'],
                        status=row['status'],
                        pedido_compra_timestamp=parse_datetime(row['pedido_compra_timestamp']),
                        pedido_entregue_timestamp=parse_datetime(row['pedido_entregue_timestamp']),
                        data_estimada_entrega=parse_date(row['data_estimada_entrega']),
                        tempo_entrega_dias=parse_float(row['tempo_entrega_dias']),
                        tempo_entrega_estimado_dias=parse_float(row['tempo_entrega_estimado_dias']),
                        diferenca_entrega_dias=parse_float(row['diferenca_entrega_dias']),
                        entrega_no_prazo=row['entrega_no_prazo'],
                    ))
                    count += 1
                    if count % 50000 == 0:
                        print(f'Pedidos loaded: {count}')
                print(f'Total pedidos loaded: {count}')
            finally:
                f.close()

            reader, f = read_csv_from_zip(z, 'fat_itens_pedidos.csv')
            try:
                count = 0
                for row in reader:
                    session.add(ItemPedido(
                        id_pedido=row['id_pedido'],
                        id_item=int(row['id_item']),
                        id_produto=row['id_produto'],
                        id_vendedor=row['id_vendedor'],
                        preco_BRL=float(row['preco_BRL']),
                        preco_frete=float(row['preco_frete']),
                    ))
                    count += 1
                print(f'Total itens load: {count}')
            finally:
                f.close()

            reader, f = read_csv_from_zip(z, 'fat_avaliacoes_pedidos.csv')
            try:
                seen_ids = set()
                count = 0
                for row in reader:
                    if row['id_avaliacao'] not in seen_ids:
                        seen_ids.add(row['id_avaliacao'])
                        session.add(AvaliacaoPedido(
                            id_avaliacao=row['id_avaliacao'],
                            id_pedido=row['id_pedido'],
                            avaliacao=int(row['avaliacao']),
                            titulo_comentario=row.get('titulo_comentario'),
                            comentario=row.get('comentario'),
                            data_comentario=parse_datetime(row.get('data_comentario')),
                            data_resposta=parse_datetime(row.get('data_resposta')),
                        ))
                        count += 1
                print(f'Total avaliacoes loaded: {count}')
            finally:
                f.close()

        print('Committing all fact data...')
        session.commit()
        print('CSV data imported successfully.')
        
        # Verify import
        print('Verifying import...')
        print('Pedidos in DB:', session.query(Pedido).count())
        print('ItemsPedidos in DB:', session.query(ItemPedido).count())
        print('Avaliacoes in DB:', session.query(AvaliacaoPedido).count())
    finally:
        session.close()


if __name__ == '__main__':
    main()
