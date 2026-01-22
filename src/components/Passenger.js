import { useState } from "react";

function Passenger({ onNext, onBack }) {
    const [count, setCount] = useState(1);
    const [passengers, setPassengers] = useState([]);

    const generate = () => {
        if (count < 1) {
            alert("Passenger count must be at least 1");
            return;
        }

        setPassengers(
            Array.from({ length: count }, () => ({
                name: "",
                age: ""
            }))
        );
    };

    const updatePassenger = (index, field, value) => {
        const updated = [...passengers];
        updated[index][field] = value;
        setPassengers(updated);
    };

    const submit = () => {
        if (passengers.length === 0) {
            alert("Click Generate Passengers first");
            return;
        }

        if (passengers.some(p => !p.name || !p.age)) {
            alert("Fill all passenger details");
            return;
        }

        localStorage.setItem("passengers", JSON.stringify(passengers));
        onNext();
    };

    return (
        <>
            <h3>Passenger Details</h3>

            <input
                type="number"
                placeholder="Number of Passengers"
                value={count}
                onChange={e => setCount(e.target.value)}
            />
            <button onClick={generate}>Generate</button>

            {passengers.map((p, i) => (
                <div key={i}>
                    <input
                        placeholder={`Passenger ${i + 1} Name`}
                        onChange={e => updatePassenger(i, "name", e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Age"
                        onChange={e => updatePassenger(i, "age", e.target.value)}
                    />
                </div>
            ))}

            <div style={{ display: "flex", gap: "10px" }}>
                <button className="secondary" onClick={onBack}>Back</button>
                <button onClick={submit}>Continue</button>
            </div>
        </>
    );
}

export default Passenger;
