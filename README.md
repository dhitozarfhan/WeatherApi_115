# Weather Indonesia Open API 🌦️

Final University Project: **System Architecture & Open API Development**

This project demonstrates a complete **3-Tier Architecture** for a real-time weather data platform across Indonesia. It includes a secure developer API, a management dashboard, and interactive visualizations.

## 🏗️ Architecture Overview

The system is divided into three distinct layers:
1.  **Presentation Layer (Frontend)**: React.js, Vite, TailwindCSS, Leaflet.js.
2.  **Application Layer (Backend Server)**: Node.js, Express, Sequelize ORM, JWT, API Key Auth.
3.  **Data Layer (Database)**: MySQL (currently configured with SQLite for seamless demo).

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Installation
Run the following command in the root directory to install dependencies for both the backend and frontend:
```bash
npm run install:all
```

### 3. Running the Project
To start both the backend server and the frontend development server simultaneously:
```bash
npm start
```
-   **Backend**: `http://localhost:5000`
-   **Frontend**: `http://localhost:5173`

### 4. Seed Data
Before testing, seed the database with initial weather records:
```bash
curl -X POST http://localhost:5000/api/admin/seed
```

## 📂 Project Structure
-   `/backend`: express server, controllers, models, and security middleware.
-   `/frontend`: react application, dashboard, and map components.
-   `architecture.md`: Detailed technical architecture diagram.

## 🔑 API Keys
-   Register a new account on the landing page.
-   Login to the dashboard.
-   Generate your custom API Key.
-   Use the key in the `x-api-key` header for any API requests.

---
**Faculty of Computer Science**
*Weather Indonesia Open API Team*
