# HRMS Lite (Human Resource Management System)

## 📝 Project Overview
HRMS Lite is a full-stack web application designed for small-scale human resource management. It allows administrators to maintain a digital directory of employees and track their daily attendance status. The project focuses on a clean user experience, real-time data synchronization with a cloud database, and robust server-side validation for data integrity.

## 🛠 Tech Stack Used
- **Frontend:** React.js (Vite) for the UI framework, Tailwind CSS for styling, and Lucide-React for iconography.
- **Backend:** Python (FastAPI) for a high-performance asynchronous API.
- **Database:** MongoDB Atlas (Cloud NoSQL) for scalable data storage.
- **Communication:** Axios for frontend-to-backend HTTP requests.

---

## ⚙️ Steps to Run the Project Locally

### 1. Backend Setup
1. Navigate to the backend folder: 
   ```bash
   cd backend

   Create a virtual environment:

Bash
python -m venv venv
Activate the environment:

Windows: .\venv\Scripts\activate

Mac/Linux: source venv/bin/activate

###Install dependencies:

##Bash
pip install -r requirements.txt
Create a .env file in the backend folder and add your connection string:

##Code snippet
MONGO_URI=your_mongodb_uri_here
###Start the server:

##Bash
uvicorn main:app --reload
###2. Frontend Setup
Navigate to the client folder:

Bash
cd client
Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Access the app at: http://localhost:5173

✨ Features
Employee Management: Add employees with unique IDs/Emails, view the staff list, and delete records.

Attendance Management: Mark "Present" or "Absent" for the current date and view full attendance history for each staff member.

Dashboard: Live summary of total employees and current day's attendance count.

⚠️ Assumptions or Limitations
Authentication: The system currently assumes a single-admin environment; user login and role-based access control (RBAC) are not implemented.

Date Locking: Attendance is based on the local system's calendar date (YYYY-MM-DD); manual backdating of attendance is not supported in the current UI.

Concurrency: The system is designed for a single admin to manage records; simultaneous multi-admin edits are not explicitly handled.
