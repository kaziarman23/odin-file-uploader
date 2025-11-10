# Express Prisma File App

A simple file and folder management web app built with **Node.js**, **Express**, **Prisma**, and **EJS**.  
Authenticated users can create folders, upload files, view file details, and download files. Sessions are persisted in the database using **Prisma Session Store**.

---

## Features

- User authentication with **Passport.js** and **bcrypt**
- Session management stored in database via **Prisma Session Store**
- Create, Read, Update, Delete (CRUD) folders
- Upload files to folders using **Multer**
- File validation: file type and size limit (default 5MB, allows `.png`, `.jpeg`, `.pdf`)
- View file details (name, size, upload time)
- Download uploaded files
- Easy to switch to cloud storage (Cloudinary or Supabase)

---

## Tech Stack

- Node.js + Express
- PostgreSQL (or SQLite for local dev)
- Prisma ORM
- Passport.js for authentication
- Multer for file uploads
- EJS templates
- connect-flash for flash messages
- dotenv for environment variables

---

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/kaziarman23/odin-file-uploader.git
cd odin-file-uploader
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file at the project root:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/fileappdb
SESSION_SECRET=devsecret123
```

> Adjust `DATABASE_URL` according to your local database credentials.
> Make sure the database exists:

```bash
psql -U postgres
CREATE DATABASE fileappdb;
\q
```

> Optional: For quick local dev, switch to SQLite by changing `prisma/schema.prisma` datasource:

```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

---

4. **Run Prisma migrations**

```bash
npx prisma migrate dev --name init
npx prisma generate
```

---

## Running the App

Start the development server:

```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

---

## Usage

1. **Sign Up** as a new user
2. **Log in**
3. **Create folders**
4. **Upload files** to folders
5. **View file details** (name, size, upload time)
6. **Download files**
7. **Sessions** persist in the database

---

## Project Structure

```
express-prisma-fileapp/
│
├─ app.js               # Main server
├─ package.json
├─ .env
├─ prisma/
│   └─ schema.prisma
├─ routes/
│   ├─ auth.js
│   └─ folders.js
├─ middleware/
│   └─ upload.js
├─ views/
│   ├─ layout.ejs
│   ├─ login.ejs
│   ├─ signup.ejs
│   ├─ folders.ejs
│   └─ folder-detail.ejs
├─ public/
│   └─ css/style.css
└─ uploads/             # Local file storage for uploads
```

---

## Deployment

You can deploy on platforms like:

- **Render**
- **Heroku**
- **Railway**
- **Fly.io**

**Steps:**

1. Push code to GitHub
2. Connect your repo to the PaaS
3. Set environment variables (`DATABASE_URL`, `SESSION_SECRET`)
4. Ensure PostgreSQL or SQLite is configured
5. Deploy

---

## Notes

- Multer currently stores files locally (`uploads/` folder)
- You can integrate cloud storage like **Cloudinary** or **Supabase** for production
- File types and size can be customized in `middleware/upload.js`
