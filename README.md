# 🏡 Airbnb Clone

A full-stack accommodation listing web application inspired by Airbnb. Users can explore available homes, view property details, manage favorites, and host users can add, edit, and delete their property listings.

This project was built to practice full-stack web development using **Node.js, Express.js, MongoDB, and EJS**.

## ✨ Features

- **User Authentication** – User registration and login.
- **Session Management** – Maintains user login sessions.
- **Add Homes** – Hosts can create and publish property listings.
- **List Homes** – Browse available accommodation listings.
- **Edit & Delete Homes** – Hosts can manage their properties.
- **Favorites** – Save and manage favorite properties.
- **Image Uploads** – Upload property images.
- **Home Details** – View individual property information.
- **Host Dashboard** – Manage hosted properties.
- **Responsive Design** – User-friendly interface across different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and layout |
| Tailwind CSS | Responsive UI styling |
| JavaScript | Client-side functionality |
| Node.js | Backend runtime |
| Express.js | Server and routing |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| Multer | Image uploads |
| Express Session | Session management |
| bcrypt | Password hashing |

## 📂 Project Structure

```text
Airbnb-Clone/
│
├── controller/       # Application controllers
├── models/           # Database models
├── Routes/           # Application routes
├── public/           # CSS, images and static files
├── uploads/          # Uploaded property images
├── view/             # EJS templates
├── rules/            # Property rules and documents
├── utils/            # Utility functions
│
├── app.js            # Main application file
├── package.json      # Project dependencies
├── package-lock.json
└── .gitignore
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

**2. Navigate to the project directory**

```bash
cd YOUR_REPOSITORY
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
PORT=3000
```

Make sure your application loads these variables using `dotenv` and uses them for the MongoDB connection, session secret, and port.

**5. Start the application**

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

**6. Open in your browser**

```text
http://localhost:3000
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | Secret used to secure sessions |
| `PORT` | Port on which the server runs |


## 📸 Screenshots

![Home Page](screenshots/home.png)

## 🎯 Project Objective

The main objective of this project was to gain practical experience in full-stack web development, including backend development, database integration, authentication, session handling, file uploads, routing, and responsive user interface design.

## 👨‍💻 Author

**Suresh Suthar**

- GitHub: [@Sureshsuthar9211](https://github.com/Sureshsuthar9211)
- Linked-in: [@Sureshsuthar06](https://www.linkedin.com/in/sureshsuthar06/)

---

⭐ If you find this project interesting, consider giving it a star!