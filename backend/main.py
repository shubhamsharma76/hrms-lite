import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import motor.motor_asyncio
from pydantic import BaseModel, EmailStr
from typing import List
from dotenv import load_dotenv
from bson import ObjectId
from datetime import datetime

load_dotenv()
MONGO_URI = os.getenv("MONGO_URI")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)
db = client.hrms_lite 
employees_col = db.get_collection("employees")
attendance_col = db.get_collection("attendance")

def fix_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

class EmployeeModel(BaseModel):
    employee_id: str
    name: str
    email: EmailStr
    department: str

class EmployeeResponse(EmployeeModel):
    id: str

class AttendanceModel(BaseModel):
    employee_id: str
    date: str
    status: str


@app.get("/employees", response_model=List[EmployeeResponse])
async def get_employees():
    employees = []
    async for doc in employees_col.find({}):
        employees.append(fix_id(doc))
    return employees

@app.post("/employees", response_model=EmployeeResponse)
async def create_employee(employee: EmployeeModel):
    existing = await employees_col.find_one({
        "$or": [{"email": employee.email}, {"employee_id": employee.employee_id}]
    })
    if existing:
        raise HTTPException(status_code=400, detail="Employee ID or Email already exists")
    new_emp = await employees_col.insert_one(employee.dict())
    created = await employees_col.find_one({"_id": new_emp.inserted_id})
    return fix_id(created)

@app.delete("/employees/{id}")
async def delete_employee(id: str):
    res = await employees_col.delete_one({"_id": ObjectId(id)})
    if res.deleted_count:
        return {"message": "Deleted"}
    raise HTTPException(status_code=404)

@app.post("/attendance")
async def mark_attendance(att: AttendanceModel):
    await attendance_col.update_one(
        {"employee_id": att.employee_id, "date": att.date},
        {"$set": att.dict()},
        upsert=True
    )
    return {"message": "Success"}

@app.get("/attendance/{employee_id}")
async def get_attendance(employee_id: str):
    records = []
    async for doc in attendance_col.find({"employee_id": employee_id}):
        records.append(fix_id(doc))
    return records

@app.get("/dashboard/summary")
async def get_summary():
    emp_count = await employees_col.count_documents({})
    today = datetime.now().strftime("%Y-%m-%d")
    present_today = await attendance_col.count_documents({"date": today, "status": "Present"})
    return {
        "total_employees": emp_count,
        "present_today": present_today
    }