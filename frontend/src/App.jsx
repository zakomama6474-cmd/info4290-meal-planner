import { useEffect, useState } from "react";

function App() {
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        fetch("http://127.0.0.1:8000")
            .then((response) => response.json())
            .then((data) => setMessage(data.message))
            .catch(() => setMessage("Could not connect to backend"));
    }, []);

    return (
        <div>
            <h1>Meal Planner</h1>
            <p>Backend Status: {message}</p>
        </div>
    );
}

export default App;
