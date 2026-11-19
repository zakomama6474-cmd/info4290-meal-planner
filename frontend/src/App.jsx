import { useEffect, useState } from "react";

function App() {
      const [meals, setMeals] = useState([]);
      const [preferences, setPreferences] = useState([]);
      const [dietaryPreference, setDietaryPreference] = useState("");
      const [allergies, setAllergies] = useState("");
      const [calorieGoal, setCalorieGoal] = useState("");
      const [budgetGoal, setBudgetGoal] = useState("");
      const [estimatedCost, setEstimatedCost] = useState("");
      const [filteredMeals, setFilteredMeals] = useState([]);
      const [weeklyPlan, setWeeklyPlan] = useState([]);
      const [dayOfWeek, setDayOfWeek] = useState("");
      const [plannedMeal, setPlannedMeal] = useState("");

      const [nutrition, setNutrition] = useState([]);
      const [mealNameNutrition, setMealNameNutrition] = useState("");
      const [calories, setCalories] = useState("");
      const [protein, setProtein] = useState("");
      const [carbohydrates, setCarbohydrates] = useState("");
      const [fat, setFat] = useState("");


      const [name, setName] = useState("");
      const [description, setDescription] = useState("");

    const loadPreferences = () => {
    fetch("http://127.0.0.1:8000/preferences")
        .then((response) => response.json())
        .then((data) => {
            setPreferences(data);
            console.log(data);
        })
        .catch((error) => console.error(error));
};  

    const loadWeeklyPlan = () => {
    fetch("http://127.0.0.1:8000/weekly-plan")
        .then((response) => response.json())
        .then((data) => {
            setWeeklyPlan(data);
        })
        .catch((error) => console.error(error));
};

    const loadMeals = () => {
    fetch("http://127.0.0.1:8000/meals")
        .then((response) => response.json())
        .then((data) => {
            setMeals(data);
            setFilteredMeals(data);
        })
        .catch((error) => console.error(error));
};
        
    const loadNutrition = () => {
    fetch("http://127.0.0.1:8000/nutrition")
        .then((response) => response.json())
        .then((data) => {
            setNutrition(data);
        })
        .catch((error) => console.error(error));
};

    useEffect(() => {
    loadMeals();
    loadPreferences();
    loadWeeklyPlan();
    loadNutrition();
}, []);
    
console.log("Meals state:", meals);
const totalMealCost = filteredMeals.reduce(
  (sum, meal) => sum + (meal.estimated_cost || 0),
  0
);

let currentBudgetGoal = 0;

if (preferences.length > 0) {
  currentBudgetGoal = Number(
    preferences[preferences.length - 1].budget_goal
  );
}

const remainingBudget =
  currentBudgetGoal - totalMealCost;


    return ( 
    <div> 
        <h1>Meal Planner</h1> 
        <h2>Add Meal</h2>
        

        <input
  type="text"
  placeholder="Meal Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<br />

<input
  type="text"
  placeholder="Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/><input
  type="number"
  placeholder="Estimated Cost"
  value={estimatedCost}
  onChange={(e) => setEstimatedCost(e.target.value)}
/>

<br />

<br />

<button
  onClick={() => {
    fetch("http://127.0.0.1:8000/meals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        description: description,
        estimated_cost: estimatedCost,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
    console.log(data);
    loadMeals();
    setName("");
    setDescription("");
    setEstimatedCost("");
})
      .catch((error) => console.error(error));
  }}
>
  Add Meal
</button>

<h2>Add Preferences</h2>

<input
  type="text"
  placeholder="Dietary Preference"
  value={dietaryPreference}
  onChange={(e) => setDietaryPreference(e.target.value)}
/>

<br />

<input
  type="text"
  placeholder="Allergies"
  value={allergies}
  onChange={(e) => setAllergies(e.target.value)}
/>

<br />

<h2>Nutritional Analysis</h2>

<input
  type="text"
  placeholder="Meal Name"
  value={mealNameNutrition}
  onChange={(e) => setMealNameNutrition(e.target.value)}
/>

<br />

<input
  type="number"
  placeholder="Calories"
  value={calories}
  onChange={(e) => setCalories(e.target.value)}
/>

<br />

<input
  type="number"
  placeholder="Protein"
  value={protein}
  onChange={(e) => setProtein(e.target.value)}
/>

<br />

<input
  type="number"
  placeholder="Carbohydrates"
  value={carbohydrates}
  onChange={(e) => setCarbohydrates(e.target.value)}
/>

<br />

<input
  type="number"
  placeholder="Fat"
  value={fat}
  onChange={(e) => setFat(e.target.value)}
/>

<br />

<button
  onClick={() => {
    fetch("http://127.0.0.1:8000/nutrition", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        meal_name: mealNameNutrition,
        calories: calories,
        protein: protein,
        carbohydrates: carbohydrates,
        fat: fat,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        loadNutrition();
        setMealNameNutrition("");
        setCalories("");
        setProtein("");
        setCarbohydrates("");
        setFat("");
      })
      .catch((error) => console.error(error));
  }}
>
  Save Nutrition
</button>

<ul>
  {nutrition.map((item) => (
    <li key={item.id}>
      {item.meal_name}
      <br />
      Calories: {item.calories}
      <br />
      Protein: {item.protein}g
      <br />
      Carbohydrates: {item.carbohydrates}g
      <br />
      Fat: {item.fat}g
    </li>
  ))}
</ul>


<input
  type="text"
  placeholder="Calorie Goal"
  value={calorieGoal}
  onChange={(e) => setCalorieGoal(e.target.value)}
/>

<br />

<input
  type="text"
  placeholder="Budget Goal"
  value={budgetGoal}
  onChange={(e) => setBudgetGoal(e.target.value)}
/>

<br />

<button
  onClick={() => {
    fetch("http://127.0.0.1:8000/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dietary_preference: dietaryPreference,
        allergies: allergies,
        calorie_goal: calorieGoal,
        budget_goal: budgetGoal,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        loadPreferences();
        setDietaryPreference("");
        setAllergies("");
        setCalorieGoal("");
        setBudgetGoal("");
      })
      .catch((error) => console.error(error));
  }}
>
  Save Preferences
</button>

        <h3>User Preferences</h3>

<ul>
  {preferences.map((preference) => (
    <li key={preference.id}>
      Dietary Preference: {preference.dietary_preference}
      <br />
      Allergies: {preference.allergies}
      <br />
      Calorie Goal: {preference.calorie_goal}
      <br />
      Budget Goal: {preference.budget_goal}
    </li>
  ))}
</ul>

<input
  type="text"
  placeholder="Day of Week"
  value={dayOfWeek}
  onChange={(e) => setDayOfWeek(e.target.value)}
/>

<br />

<input
  type="text"
  placeholder="Meal Name"
  value={plannedMeal}
  onChange={(e) => setPlannedMeal(e.target.value)}
/>

<br />

<button
  onClick={() => {
    fetch("http://127.0.0.1:8000/weekly-plan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        day_of_week: dayOfWeek,
        meal_name: plannedMeal,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        loadWeeklyPlan();
        setDayOfWeek("");
        setPlannedMeal("");
      })
      .catch((error) => console.error(error));
  }}
>
  Save Weekly Plan
</button>

<ul>
  {weeklyPlan.map((plan) => (
    <li key={plan.id}>
      {plan.day_of_week}: {plan.meal_name}
    </li>
  ))}
</ul>

<h3>Budget Goal: ${currentBudgetGoal.toFixed(2)}</h3>

<h3>Remaining Budget: ${remainingBudget.toFixed(2)}</h3>

<h3>Total Meal Cost: ${totalMealCost.toFixed(2)}</h3>

       <h4>Saved Meals</h4>
        <ul>
  {filteredMeals.map((meal) => (
  <li key={meal.id}>
  <strong>{meal.name}</strong>
  <br />
  {meal.description}
  <br />
  Category: {meal.dietary_category}
  <br />
Cost: ${meal.estimated_cost}
</li>
  ))}
</ul>
                </div> 
                ); 
            } 
            
            export default App;