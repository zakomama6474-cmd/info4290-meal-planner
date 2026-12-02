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

      const [mealCandidates, setMealCandidates] = useState([]);
      const [selectedNutrition, setSelectedNutrition] = useState([]);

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
        
    

    useEffect(() => {
    loadMeals();
    loadPreferences();
    loadWeeklyPlan();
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

<h2>Nutritional Analysis (CNF)</h2>



<br />



{selectedNutrition.length > 0 && (
  <div>
    <h4>{selectedNutrition[0].food}</h4>

    {selectedNutrition.map((item, index) => (
      <p key={index}>
        {item.nutrient}: {item.amount} {item.unit}
      </p>
    ))}
  </div>
)}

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
      <br />

      <button
        onClick={() => {
          fetch(
  `http://127.0.0.1:8000/meal-candidates/${encodeURIComponent(meal.name)}`
)
            .then((response) => response.json())
            .then((data) => {
    console.log("Candidates:", data);
    setMealCandidates(data);
})
            .catch((error) => console.error(error));
        }}
      >
        View Nutrition
      </button>
    </li>
  ))}
</ul>

<h4>CNF Candidate Matches</h4>

<ul>
  {mealCandidates.map((candidate) => (
    <li key={candidate.food_code}>
      {candidate.food_description_en}

      <button
        onClick={() => {
          fetch(`http://127.0.0.1:8000/food-nutrition/${candidate.food_code}`)
            .then((response) => response.json())
            .then((data) => {
    console.log("Nutrition:", data);
    setSelectedNutrition(data);
})
            .catch((error) => console.error(error));
        }}
      >
        Show Nutrition
      </button>
    </li>
  ))}
</ul>

<h4>Nutritional Information</h4>

<h4>Nutritional Information</h4>

{selectedNutrition.length > 0 && (
  <div>
    <h5>{selectedNutrition[0].food}</h5>

    {selectedNutrition.map((item, index) => (
      <div key={index}>
        <strong>{item.nutrient}</strong>: {item.amount} {item.unit}
      </div>
    ))}
  </div>
)}


    </div>
  );
}

export default App;