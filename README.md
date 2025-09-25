```markdown
# Finance Tracker

A full-stack personal finance management application built with **NestJS** (backend) and **Flutter** (frontend).  
The goal of this project is to track incomes, expenses, and savings in a simple but scalable way.

---

## 🚀 Tech Stack

**Backend (API)**  
- [NestJS](https://nestjs.com/) with TypeScript  
- [TypeORM](https://typeorm.io/)  
- PostgreSQL (primary database)  
- JWT Authentication  
- Docker support (optional for DB and backend services)

**Frontend (Mobile)**  
- [Flutter](https://flutter.dev/)  
- Provider / Riverpod for state management  
- Material 3 UI design  

---

## 📂 Project Structure

```

finance-tracker/
│── finance-tracker-backend/   # NestJS backend
│── finance-tracker-frontend/  # Flutter frontend (to be added)
│── .gitignore
│── README.md

````

---

## ⚙️ Getting Started

### Backend (NestJS)
1. Clone the repository
   ```bash
   git clone https://github.com/SeyitErhanTuran/finance-tracker.git
   cd finance-tracker/finance-tracker-backend
````

2. Install dependencies

   ```bash
   npm install
   ```
3. Configure environment variables
   Create a `.env` file:

   ```env
   DATABASE_HOST=localhost
   DATABASE_PORT=5432
   DATABASE_USER=postgres
   DATABASE_PASSWORD=postgres
   DATABASE_NAME=finance_tracker
   JWT_SECRET=your_secret_key
   ```
4. Run the app

   ```bash
   npm run start:dev
   ```

### Frontend (Flutter)

*To be added once the frontend project is initialized.*

---

## 🗂️ Features (Planned)

* [x] User registration & login (JWT)
* [x] User entity & database schema setup
* [ ] Income & expense CRUD
* [ ] Categories & tags
* [ ] Dashboard with charts
* [ ] Flutter mobile app integration

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 License

MIT License © 2025 [Seyit Erhan Turan](https://github.com/SeyitErhanTuran)

```
