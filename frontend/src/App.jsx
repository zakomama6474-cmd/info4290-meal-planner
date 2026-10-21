import { useEffect, useState } from "react";

function App() {
     const [meals, setMeals] = useState([]);
      const [name, setName] = useState("");
      const [description, setDescription] = useState("");

    const loadMeals = () => {
    fetch("http://127.0.0.1:8000/meals")
        .then((response) => response.json())
        .then((data) => {
            setMeals(data);
        })
        .catch((error) => console.error(error));
};

     useEffect(() => {
    loadMeals();
}, []);
    
console.log("Meals state:", meals);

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
/>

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
      }),
    })
      .then((response) => response.json())
      .then((data) => {
    console.log(data);
    loadMeals();
    setName("");
    setDescription("");
})
      .catch((error) => console.error(error));
  }}
>
  Add Meal
</button>

        <h3>Saved Meals</h3> 
       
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
