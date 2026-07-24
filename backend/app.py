from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Student(BaseModel):
    name: str
    age: int
    skill: str
    experience: int

@app.post("/evaluate")
def evaluate(student: Student):

    score = 85

    recommendation = (
        f"{student.name} should focus on advanced {student.skill} projects."
    )

    return {
        "score": score,
        "recommendation": recommendation
    }