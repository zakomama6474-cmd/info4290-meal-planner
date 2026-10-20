import { useEffect, useState } from "react";

function App() {
     const [meals, setMeals] = useState([]);
      
     useEffect(() => { 
        fetch("http://127.0.0.1:8000/meals") 
        .then((response) => response.json()) 
        .then((data) => {
            console.log(data);
            setMeals(data)})
        .catch((error) => console.error("Fetch error:", error)); 
    }, []); 
    
console.log("Meals state:", meals);

    return ( 
    <div> 
        <h1>Meal Planner</h1> 
        <h2>Saved Meals</h2> 
        <ul>
  {meals.map((meal) => (
    <li key={meal.id}>
      <strong>{meal.name}</strong>
      <br />
      {meal.description}
    </li>
  ))}
</ul>
                </div> 
                ); 
            } 
            
            export default App;
