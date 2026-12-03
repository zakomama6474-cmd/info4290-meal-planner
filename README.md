# Meal Planner and Nutritional Analysis Application

INFO 4290 Final Project

## Technologies

- React
- FastAPI
- PostgreSQL
- Canadian Nutrient File (CNF)

## Features

- Meal Creation
- Grocery Budgeting
- Weekly Meal Planning
- CNF Nutritional Analysis

## Running The Frontend

Navigate to:

frontend

Run:

npm install
npm run dev

The frontend will be available at:

http://localhost:5173

## Running The Backend

Navigate to:

backend

Activate the virtual environment.

Run:

uvicorn main:app --reload

The backend will be available at:

http://127.0.0.1:8000

## Database

PostgreSQL database:

meal_planner_db

The database contains:

- meals
- preferences
- weekly_plan
- cnf_food
- cnf_nutrient
- cnf_nutrient_amount

## CNF Data Source

Health Canada Canadian Nutrient File (CNF).