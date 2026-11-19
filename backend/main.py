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
                    "dietary_category": row.dietary_category,
                    "estimated_cost": float(row.estimated_cost) if row.estimated_cost is not None else 0

                }
            )

        return meals
@app.post("/preferences")
def create_preference(preference=Body()):
    with engine.connect() as connection:
        connection.execute(
            text(
                """
                INSERT INTO preferences (
                    dietary_preference,
                    allergies,
                    calorie_goal,
                    budget_goal
                )
                VALUES (
                    :dietary_preference,
                    :allergies,
                    :calorie_goal,
                    :budget_goal
                )
                """
            ),
            {
                "dietary_preference": preference["dietary_preference"],
                "allergies": preference["allergies"],
                "calorie_goal": preference["calorie_goal"],
                "budget_goal": preference["budget_goal"]
            }
        )

        connection.commit()

    return {"message": "Preference created"}

@app.get("/preferences")
def get_preferences():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM preferences")
        )

        preferences = []

        for row in result:
            preferences.append(
                {
                    "id": row.id,
                    "dietary_preference": row.dietary_preference,
                    "allergies": row.allergies,
                    "calorie_goal": row.calorie_goal,
                    "budget_goal": float(row.budget_goal),
                }
            )

        return preferences

@app.post("/meals")
def create_meal(meal=Body()):
    with engine.connect() as connection:
        connection.execute(
            text(
                """
                INSERT INTO meals (
                    name,
                    description,
                    estimated_cost
                )
                VALUES (
                    :name,
                    :description,
                    :estimated_cost
                )
                """
            ),
            {
                "name": meal["name"],
                "description": meal["description"],
                "estimated_cost": meal["estimated_cost"]
            }
        )

        connection.commit()

@app.get("/weekly-plan")
def get_weekly_plan():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM weekly_plan")
        )

        weekly_plan = []

        for row in result:
            weekly_plan.append(
                {
                    "id": row.id,
                    "day_of_week": row.day_of_week,
                    "meal_name": row.meal_name,
                }
            )

        return weekly_plan

@app.post("/weekly-plan")
def create_weekly_plan(plan=Body()):
    with engine.connect() as connection:
        connection.execute(
            text(
                """
                INSERT INTO weekly_plan (
                    day_of_week,
                    meal_name
                )
                VALUES (
                    :day_of_week,
                    :meal_name
                )
                """
            ),
            {
                "day_of_week": plan["day_of_week"],
                "meal_name": plan["meal_name"]
            }
        )

        connection.commit()

    return {"message": "Plan created"}

@app.get("/nutrition")
def get_nutrition():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM meal_nutrition")
        )

        nutrition = []

        for row in result:
            nutrition.append(
                {
                    "id": row.id,
                    "meal_name": row.meal_name,
                    "calories": row.calories,
                    "protein": row.protein,
                    "carbohydrates": row.carbohydrates,
                    "fat": row.fat
                }
            )

        return nutrition

@app.post("/nutrition")
def create_nutrition(nutrition=Body()):
    with engine.connect() as connection:
        connection.execute(
            text(
                """
                INSERT INTO meal_nutrition (
                    meal_name,
                    calories,
                    protein,
                    carbohydrates,
                    fat
                )
                VALUES (
                    :meal_name,
                    :calories,
                    :protein,
                    :carbohydrates,
                    :fat
                )
                """
            ),
            {
                "meal_name": nutrition["meal_name"],
                "calories": nutrition["calories"],
                "protein": nutrition["protein"],
                "carbohydrates": nutrition["carbohydrates"],
                "fat": nutrition["fat"]
            }
        )

        connection.commit()

    return {"message": "Nutrition created"}

    return {"message": "Meal created"}