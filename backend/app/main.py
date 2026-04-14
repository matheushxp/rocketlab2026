from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text
from app.database import engine
from app.routers.produto import router as produto_router

app = FastAPI(
    title="Sistema de Compras Online",
    description="API para gerenciamento de pedidos, produtos, consumidores e vendedores.",
    version="1.0.0",
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5175",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(produto_router)


def ensure_imagem_url_column():
    inspector = inspect(engine)
    if inspector.has_table("produtos"):
        columns = {column["name"] for column in inspector.get_columns("produtos")}
        if "imagem_url" not in columns:
            with engine.connect() as conn:
                conn.execute(text("ALTER TABLE produtos ADD COLUMN imagem_url VARCHAR(1024)"))
                conn.commit()


@app.on_event("startup")
def startup_event():
    ensure_imagem_url_column()


@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "message": "API rodando com sucesso!"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
