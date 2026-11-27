
# CodeVerse 🎮

CodeVerse is a gamified, project-based learning platform designed to make learning programming more interactive and engaging.

## Features

- Interactive pixel-art campus environment
- Multiple learning domains
- Mission-based learning experience
- Coding practice and project building
- XP and progress tracking
- User progress stored using MongoDB

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas

## Project Structure

```text
CodeVerse/
├── server/
│   ├── models/
│   ├── routes/
│   └── server.js
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   └── utils/
├── public/
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ayushihck11234/CodeVerse.git
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the server folder and configure the required variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Add any other environment variables required by your application.

### 5. Run the application

Start the backend and frontend in separate terminals using their respective start commands.

## Author

Ayushi
