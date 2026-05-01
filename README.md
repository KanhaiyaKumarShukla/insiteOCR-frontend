# InsiteOCR — Image Upload (MERN)

A simple full-stack app to upload images of any type. Drag-and-drop UI, gallery view, MongoDB-backed metadata.

## Stack
- **Client**: React 18 + Vite + Tailwind CSS + Axios
- **Server**: Node.js + Express + Multer + Mongoose (MongoDB)

## Folder layout
```
insiteOCR/
├── client/        # React frontend (Vite)
└── server/        # Express API
```

## Getting started

### 1. Server
```bash
cd server
cp .env.example .env      # then edit MONGODB_URI if needed
npm install
npm run dev               # http://localhost:5000
```

### 2. Client
```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

The client proxies `/api` requests to the server (see `client/vite.config.js`).

## API

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| POST   | `/api/images`      | Upload one image         |
| GET    | `/api/images`      | List all uploaded images |
| GET    | `/api/images/:id`  | Get one image record     |
| DELETE | `/api/images/:id`  | Delete an image          |

Uploaded files are stored on disk under `server/uploads/` and served at `/uploads/<filename>`.
