
import React, { useState, useEffect } from "react";

const App = () => {
    const [number, setNumber] = useState("");
    const [numbers, setNumbers] = useState([]);
    const [addition, setAddition] = useState(0);

    function handleChange(e) {
        const value = e.target.value;

        setNumber(value);

        if (value !== "") {
            setNumbers(prev => [...prev, parseInt(value, 10)]);
        }
    }

    useEffect(() => {
        const total = numbers.reduce((sum, num) => sum + num, 0);
        setAddition(total);
    }, [numbers]);

    return (
        <div>
            <h1>Sum Calculator</h1>

            <input
                type="number"
                value={number}
                onChange={handleChange}
            />

            <p>Sum: {addition}</p>
        </div>
    );
};

export default App;
