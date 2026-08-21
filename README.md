# Victreat

This project has a backend and a frontend.

## Requirements

Install Node.js before starting. Use a recent LTS version.

## Backend setup

Open a terminal in the project folder and run:

```text
cd backend
npm install
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

The backend can use these optional environment variables:

```text
PORT=5000
NODE_ENV=development
GOOGLE_BOOKS_API=https://www.googleapis.com
GOOGLE_BOOKS_API_KEY=your_api_key
```

If you use these variables, create a file named `.env` inside the `backend` folder and add them there.

## Frontend setup

Open another terminal in the project folder and run:

```text
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in the terminal. It is usually:

```text
http://localhost:5173
```

The frontend sends API requests to the backend running on port 5000.

## Useful commands

Backend:

```text
npm run dev
npm start
npm test
```

Frontend:

```text
npm run dev
npm run build
npm run preview
npm run lint
```

Run backend and frontend commands from their own folders.