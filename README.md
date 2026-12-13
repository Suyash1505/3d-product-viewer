# 3D Product Viewer

A full-stack 3D product visualization web application built with **React, Three.js, Node.js, Express, and MongoDB**. Upload and explore 3D models directly in your browser with interactive camera controls and customizable viewing settings.

<p align="center">
  <img src="screenshots/Dashboard.png" alt="3D Product Viewer Dashboard" width="100%" />
</p>

## Live Demo

- **Frontend:** https://3d-product-viewer-three-pearl.vercel.app/
- **Backend:** https://threed-product-viewer-3t63.onrender.com/
- **GitHub Repository:** https://github.com/Suyash1505/3d-product-viewer

## Features

### 3D Model Visualization
- Load and render GLB and GLTF 3D models.
- Rotate, zoom, and pan using interactive camera controls.
- Ambient and directional lighting.
- Reset camera and zoom controls.
- Fullscreen viewing mode.

### Model Upload and Management
- Upload local GLB files.
- Upload GLTF model folders with external binary and texture assets.
- Validate model files and referenced dependencies.
- View uploaded models in the Model Library.
- Select and delete uploaded models.

### Viewer Customization
- Customize the viewer background color.
- Toggle wireframe rendering.
- Save and retrieve viewer settings from MongoDB.

## Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### 3D Model Viewer
![GLB Model](screenshots/GLB_Model.png)

### Wireframe Rendering
![Wireframe Model](screenshots/Wired_GLB_Model.png)

### Viewer Properties
![Properties Panel](screenshots/Property_pannel.png)

### GLTF Model with Textures
![Textured GLTF Model](screenshots/Texture.png)

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite |
| 3D Rendering | Three.js, React Three Fiber, Drei |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| File Upload | Multer |
| Deployment | Vercel, Render |

## Architecture

The application follows a client-server architecture.

1. **Frontend:** React provides the user interface and React Three Fiber renders 3D models.
2. **Backend:** Express provides REST APIs for model uploads, model management, and viewer settings.
3. **Database:** MongoDB stores viewer preferences and uploaded-model metadata.
4. **File Storage:** The backend stores uploaded model files and serves them through its `/uploads` route.

```text
                 Browser
                    |
             React + Three.js
                    |
                REST API
                    |
             Node.js + Express
                /       \
               /         \
        MongoDB Atlas   File Storage
        (Metadata)      (GLB / GLTF)
```

## Project Structure

```text
3d-product-viewer/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── viewer/
│       │   ├── layout/
│       │   └── ui/
│       ├── pages/
│       ├── hooks/
│       ├── services/
│       └── utils/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── uploads/
│   └── server.js
│
├── docs/
│   └── 3d_product_viewer_technical_documentation.pdf
│
├── screenshots/
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Suyash1505/3d-product-viewer.git

cd 3d-product-viewer
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5001`

### 3. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5001
```

Start the frontend:

```bash
npm run dev
```

Open the local Vite URL displayed in your terminal.

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/settings` | Retrieve viewer settings |
| PUT | `/api/settings` | Update viewer settings |
| POST | `/api/models` | Upload a GLB or GLTF model |
| GET | `/api/models` | Retrieve all uploaded models |
| GET | `/api/models/:id` | Retrieve a model by ID |
| DELETE | `/api/models/:id` | Delete an uploaded model |
| GET | `/uploads/:path` | Access uploaded model files |

### Viewer Settings

The settings API supports:
- Background color
- Wireframe mode

### Model Upload

The model upload API supports:
- GLB files
- GLTF files with their referenced binary and texture assets

GLTF folder uploads preserve relative asset paths so that referenced resources can be loaded correctly.

## Deployment

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

The frontend uses the `VITE_API_URL` environment variable to communicate with the deployed backend.

The backend uses environment variables for its port and MongoDB connection string.

## Technical Documentation

The project includes a separate technical document covering:

- High-level architecture
- Technology stack
- Implementation details
- API endpoints
- Project structure
- Local setup
- Deployment instructions
- Limitations and future improvements

[View Technical Documentation](docs/3d_product_viewer_technical_documentation.pdf)

## Known Limitations

The current free Render deployment uses an ephemeral filesystem. Uploaded model files may be lost when the backend restarts or redeploys, even if their metadata remains in MongoDB.

Permanent model storage would require a persistent disk or an object-storage service.

## Future Improvements

- Persistent cloud storage for uploaded 3D models.
- User authentication and model ownership.
- Material and texture customization.
- HDRI environment lighting.
- Model annotations and interactive hotspots.
- Automated testing and improved error handling.

## Author

**Suyash Shrivastava**

[GitHub](https://github.com/Suyash1505)

---

*Built as a full-stack 3D product visualization project using the MERN ecosystem and Three.js.*