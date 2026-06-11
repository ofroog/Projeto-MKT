from passlib.context import CryptContext

# Configuração do contexto
pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Gera o hash e guarda em uma variável
hash_para_neon = pwd.hash("SENHA_DO_ADMIN")

# EXIBE O RESULTADO NO TERMINAL (Importante!)
print("-" * 60)
print("COPIE O CÓDIGO ABAIXO PARA O NEON:")
print(hash_para_neon)
print("-" * 60)
