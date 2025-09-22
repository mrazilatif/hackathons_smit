from fastapi import APIRouter, HTTPException
from typing import Dict
from pydantic import BaseModel
from datetime import datetime, timedelta
from dotenv import load_dotenv
from pymongo import MongoClient
import os

# --------- Load environment variables ----------
load_dotenv()

# --------- MongoDB Setup ----------
from db.db import get_db
db = get_db()   # ✅ this should already return the "hackathon_smit" database

students_collection = db["students"]
chats_collection = db["chats"]

# --------- OpenAI + Agents ----------
from agents import Agent, OpenAIChatCompletionsModel, ModelSettings, Runner  # type: ignore
from openai import AsyncOpenAI  # type: ignore
from agents_crud.agent_crud import (
    read_students, read_student_by_id, add_student,
    delete_student, update_student
)
from rag.campus_faq_tools import rag_query

openai_client = AsyncOpenAI(
    api_key=os.getenv("GOOGLE_API_KEY"),
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
)

agent = Agent(
    name="StudentDataAgent",
    instructions="""
    You are an AI assistant that helps manage student records.
    You can perform the following actions:
    - Add a new student record.
    - Read existing student records.
    - Update student records.
    - Delete student records.
    When responding to user queries, use the tools provided to interact
    with the student database as needed. Always ensure that you confirm
    actions with the user before making changes.
    For general campus-related questions, use rag_query.
    """,
    model=OpenAIChatCompletionsModel(
        model="gemini-2.5-flash",
        openai_client=openai_client
    ),
    tools=[read_students, read_student_by_id, add_student, delete_student, update_student, rag_query],
    model_settings=ModelSettings(temperature=0.7, max_tokens=1000),
)

analytic = APIRouter()

# --------- Student Model ----------
class Student(BaseModel):
    name: str
    age: int
    email: str
    department: str
    graduation_year: int


# --------- Add Student Route ----------
@analytic.post("/students/add")
async def add_student_route(student: Student):
    """Insert a new student into the database."""
    try:
        doc = student.dict()
        doc["created_at"] = datetime.utcnow()
        doc["last_active"] = datetime.utcnow()

        result = students_collection.insert_one(doc)
        return {"message": "Student added successfully", "id": str(result.inserted_id)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


# --------- Campus Analytics Routes ----------

@analytic.get("/analytics/total-students")
async def get_total_students():
    """Return the total number of students."""
    try:
        count = students_collection.count_documents({})
        return {"total_students": count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@analytic.get("/analytics/students-by-department")
async def get_students_by_department():
    """Return number of students grouped by department."""
    try:
        pipeline = [{"$group": {"_id": "$department", "count": {"$sum": 1}}}]
        result = list(students_collection.aggregate(pipeline))
        return {"students_by_department": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@analytic.get("/analytics/recent-onboarded")
async def get_recent_onboarded_students(limit: int = 5):
    """Return recently added students."""
    try:
        cursor = students_collection.find().sort("created_at", -1).limit(limit)
        students = [
            {
                "id": str(doc["_id"]),
                "name": doc.get("name"),
                "department": doc.get("department"),
                "email": doc.get("email"),
                "created_at": doc.get("created_at")
            }
            for doc in cursor
        ]
        return {"recent_students": students}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@analytic.get("/analytics/active-last-7-days")
async def get_active_students_last_7_days():
    """Return students active in the last 7 days (requires 'last_active' field)."""
    try:
        seven_days_ago = datetime.utcnow() - timedelta(days=7)
        cursor = students_collection.find({"last_active": {"$gte": seven_days_ago}})
        active_students = [
            {
                "id": str(doc["_id"]),
                "name": doc.get("name"),
                "department": doc.get("department"),
                "last_active": doc.get("last_active")
            }
            for doc in cursor
        ]
        return {"active_last_7_days": active_students}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")
