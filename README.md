<p align="center">
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>
# NestJS API – Users & Products (JWT + SQLite)

API REST permettant :
- inscription / connexion avec **JWT**
- gestion complète (CRUD) des **produits** par utilisateur
- rôles **user** & **admin**



#Stack

| Techno | Rôle |
|--------|------|
| NestJS 10 | Framework |
| TypeORM | ORM |
| SQLite | Base fichier |
| JWT | Auth stateless |
| bcryptjs | Hash passwords |
| class-validator | DTO validation |
| Swagger | API docs |



#Quick start


# 1. Clone
git clone https://github.com/YOUR_USERNAME/backend-api.git
cd backend-api

# 2. Install
npm install

# 3. Env
cp .env.example .env      # remplir JWT_SECRET

# 4. Run
npm run start:dev         # http://localhost:3000

# 5. Routes
Auth (public)
POST /auth/register    { name, email, password } -> JWT
POST /auth/login       { email, password }       -> JWT

Users (JWT)
GET /users/profile     mon profil
GET /users             tous (admin)

Products (JWT)
GET    /products        list
GET    /products/:id    détail
POST   /products        créer
PUT    /products/:id    maj (owner)
DELETE /products/:id    suppr (owner)

# 6. Docs
http://localhost:3000/api
Swagger UI 

# 7. DB
rm database.sqlite
npm run start:dev