from app.database import SessionLocal
from app.models import Produto
import uuid

def populate_produtos():
    db = SessionLocal()
    produtos = [
        {
            "id_produto": str(uuid.uuid4()),
            "nome_produto": "Notebook Dell",
            "categoria_produto": "Eletrônicos",
            "peso_produto_gramas": 1500.0,
            "comprimento_centimetros": 35.0,
            "altura_centimetros": 2.0,
            "largura_centimetros": 25.0,
        },
        {
            "id_produto": str(uuid.uuid4()),
            "nome_produto": "Mouse Logitech",
            "categoria_produto": "Acessórios",
            "peso_produto_gramas": 100.0,
            "comprimento_centimetros": 10.0,
            "altura_centimetros": 4.0,
            "largura_centimetros": 6.0,
        },
        {
            "id_produto": str(uuid.uuid4()),
            "nome_produto": "Teclado Mecânico",
            "categoria_produto": "Acessórios",
            "peso_produto_gramas": 800.0,
            "comprimento_centimetros": 45.0,
            "altura_centimetros": 3.0,
            "largura_centimetros": 15.0,
        },
    ]
    for p in produtos:
        produto = Produto(**p)
        db.add(produto)
    db.commit()
    db.close()

if __name__ == "__main__":
    populate_produtos()