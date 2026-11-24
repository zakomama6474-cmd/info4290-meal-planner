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

@app.get("/nutrition/{food_name}")
def get_nutrition(food_name: str):
    with engine.connect() as connection:
        result = connection.execute(
            text(
                """
                SELECT
                    f.food_description_en,
                    n.nutrient_name_en,
                    a.nutrient_amount,
                    n.nutrient_unit
                FROM cnf_food f
                JOIN cnf_nutrient_amount a
                    ON f.food_code = a.food_code
                JOIN cnf_nutrient n
                    ON a.nutrient_code = n.nutrient_code
                WHERE f.food_description_en ILIKE :food_name
                AND a.nutrient_code IN (203, 204, 205, 208)
                ORDER BY f.food_description_en
                """
            ),
            {
                "food_name": f"%{food_name}%"
            }
        )

        nutrition = []

        for row in result:
            nutrition.append(
                {
                    "food": row.food_description_en,
                    "nutrient": row.nutrient_name_en,
                    "amount": float(row.nutrient_amount),
                    "unit": row.nutrient_unit
                }
            )

        return nutrition

    return {"message": "Nutrition created"}

    return {"message": "Meal created"}