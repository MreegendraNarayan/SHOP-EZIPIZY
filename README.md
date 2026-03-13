# SHOP-EZ: Full-Stack E-commerce Application

Welcome to SHOP-EZ! This is a comprehensive e-commerce platform built with a modern tech stack including a React frontend, Node.js backend, and a Python FastAPI AI recommendation service.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS v4, Framer Motion
- **Backend**: Node.js, Express, MongoDB
- **AI Service**: Python, FastAPI, Pandas

## Prerequisites
- Node.js (v18+)
- Python (3.9+)
- MongoDB (Local or Atlas URIs)
- Razorpay Account (optional, for payments)

---

## Step-by-Step Running Process

To run the application locally, you will need to start three separate services. It is recommended to open three separate terminal windows.

### 1. Database Setup
Ensure you have MongoDB running locally, or have a MongoDB Connection string ready (e.g., from MongoDB Atlas).

### 2. Backend Setup
1. Open a new terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Environment Variables:
   Create a `.env` file in the `backend` directory based on required variables.
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   # Provide your Razorpay credentials for payment gateway
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will typically run on `http://localhost:5000`.

### 3. AI Service Setup
The AI recommendation engine needs to be running for providing product recommendations and trending items.
1. Open a new terminal and navigate to the `ai_service` directory:
   ```bash
   cd ai_service
   ```
2. Create and activate a Python Virtual Environment:
   ```bash
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install fastapi uvicorn pandas pydantic scikit-learn
   ```
4. Start the AI service:
   ```bash
   python main.py
   # Or run using uvicorn directly: uvicorn main:app --reload
   ```
   The service will run on `http://localhost:8000`.

### 4. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Environment Variables:
   Create a `.env` file in the `frontend` directory for API base URLs (if applicable):
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_AI_API_URL=http://localhost:8000/api/ai
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`.

### 5. Accessing the App
Once all three services (Backend, AI Service, Frontend) are actively running, open your web browser and navigate to the frontend URL (usually `http://localhost:5173`) to view and interact with the application.
