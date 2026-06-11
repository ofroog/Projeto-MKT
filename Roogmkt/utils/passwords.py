from flask_bcrypt import Bcrypt

bcrypt = Bcrypt()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Valida a senha usando hash antigo do Flask-Bcrypt
    """
    try:
        return bcrypt.check_password_hash(hashed_password, plain_password)
    except Exception:
        return False

def hash_password(password: str) -> str:
    """
    Gera hash para novos usuários usando Flask-Bcrypt
    """
    return bcrypt.generate_password_hash(password).decode("utf-8")
