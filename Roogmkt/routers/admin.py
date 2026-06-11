from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from modelos import User
from routers.auth import get_current_user
from passlib.context import CryptContext
import secrets
import string

router = APIRouter(prefix="/admin", tags=["Admin"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def generate_password(length=10):
    chars = string.ascii_letters + string.digits
    return ''.join(secrets.choice(chars) for _ in range(length))


def admin_only(user: User):
    if not user.is_admin:
        raise HTTPException(status_code=403, detail="Acesso negado")


@router.get("/users")
def list_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Acesso negado")

    users = db.query(User).all()
    return users
   


@router.post("/create-user")
def create_user(
    email: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    admin_only(current_user)

    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=400, detail="Email já existe")

    password = generate_password()

    user = User(
        email=email,
        username=email.split("@")[0],
        password_hash=pwd_context.hash(password),
        must_change_password=True,
        is_admin=False
    )

    db.add(user)
    db.commit()

    return {
        "email": email,
        "temporary_password": password
    }


@router.post("/reset-password")
def reset_password(
    email: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    admin_only(current_user)

    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuário não encontrado")

    password = generate_password()

    user.password_hash = pwd_context.hash(password)
    user.must_change_password = True
    db.commit()

    return {
        "email": email,
        "temporary_password": password
    }



@router.delete("/delete-user/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    admin_only(current_user)

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="Usuário não encontrado")

    if user.is_admin:
        raise HTTPException(status_code=400, detail="Não é possível excluir admin")

    db.delete(user)
    db.commit()

    return {"ok": True}
