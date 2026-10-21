from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, text

app = FastAPI()

DATABASE_URL = "postgresql://postgres:kisskiss123@localhost:5432/meal_planner_db"

engine = create_engine(DATABASE_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/meals")
def get_meals():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM meals")
        )

        meals = []

        for row in result:
            meals.append(
                {
                    "id": row.id,
                    "name": row.name,
                    "description": row.description,
                }
            )

        return meals

@app.post("/meals")
def create_meal(meal=Body()):
    with engine.connect() as connection:
        connection.execute(
            text(
                """
                INSERT INTO meals (name, description)
                VALUES (:name, :description)
                """
            ),
            {
                "name": meal["name"],
                "description": meal["description"]
            }
        )

        connection.commit()

    return {"message": "Meal created"}