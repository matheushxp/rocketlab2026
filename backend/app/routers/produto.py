from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from app.database import get_db
from app.models import Produto, ItemPedido, AvaliacaoPedido
from app.schemas.produto import Produto as ProdutoSchema, ProdutoCreate

router = APIRouter(prefix="/produtos", tags=["produtos"])

@router.get("/", response_model=List[ProdutoSchema])
def listar_produtos(
    db: Session = Depends(get_db),
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100)
):
    produtos = db.query(Produto).offset(skip).limit(limit).all()
    return produtos

@router.get("/count")
def contar_produtos(db: Session = Depends(get_db)):
    count = db.query(func.count(Produto.id_produto)).scalar()
    return {"count": count}

# ... rest of the code

@router.get("/{produto_id}", response_model=ProdutoSchema)
def obter_produto(produto_id: str, db: Session = Depends(get_db)):
    produto = db.query(Produto).filter(Produto.id_produto == produto_id).first()
    if not produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return produto

@router.post("/", response_model=ProdutoSchema)
def criar_produto(produto: ProdutoCreate, db: Session = Depends(get_db)):
    # Generate id_produto, perhaps use uuid
    import uuid
    id_produto = str(uuid.uuid4())
    db_produto = Produto(id_produto=id_produto, **produto.model_dump())
    db.add(db_produto)
    db.commit()
    db.refresh(db_produto)
    return db_produto

@router.put("/{produto_id}", response_model=ProdutoSchema)
def atualizar_produto(produto_id: str, produto: ProdutoCreate, db: Session = Depends(get_db)):
    db_produto = db.query(Produto).filter(Produto.id_produto == produto_id).first()
    if not db_produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    for key, value in produto.model_dump().items():
        setattr(db_produto, key, value)
    db.commit()
    db.refresh(db_produto)
    return db_produto

@router.delete("/{produto_id}")
def deletar_produto(produto_id: str, db: Session = Depends(get_db)):
    db_produto = db.query(Produto).filter(Produto.id_produto == produto_id).first()
    if not db_produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    db.delete(db_produto)
    db.commit()
    return {"message": "Produto deletado"}

@router.get("/{produto_id}/avaliacao-media")
def obter_avaliacao_media(produto_id: str, db: Session = Depends(get_db)):
    # Get average rating for the product
    result = db.query(func.avg(AvaliacaoPedido.avaliacao)).join(ItemPedido, ItemPedido.id_pedido == AvaliacaoPedido.id_pedido).filter(ItemPedido.id_produto == produto_id).scalar()
    if result is None:
        return {"avaliacao_media": None}
    return {"avaliacao_media": float(result)}

@router.get("/busca/", response_model=List[ProdutoSchema])
def buscar_produtos(q: str, db: Session = Depends(get_db)):
    produtos = db.query(Produto).filter(Produto.nome_produto.ilike(f"%{q}%")).all()
    return produtos