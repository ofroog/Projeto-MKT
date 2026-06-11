from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import os
from dotenv import load_dotenv


load_dotenv()  # 🔹 carrega variáveis do .env

# 🔹 URL do banco Neon (PostgreSQL)
# Exemplo: postgresql://usuario:senha@host:5432/nome_db
DATABASE_URL = os.getenv("DATABASE_URL")  # certifique-se de que está no .env

# Criar engine com SSL obrigatório
engine = create_engine(
    DATABASE_URL,
    connect_args={"sslmode": "require"},  # 🔹 resolve erro SSL do Neon
    echo=True  # opcional: mostra queries no console para debug
)

# Criar sessão
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base para os modelos
Base = declarative_base()

# Dependência do FastAPI para injetar sessão no endpoint
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

