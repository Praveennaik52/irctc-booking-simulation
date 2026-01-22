import { useState, useEffect } from "react";
import { getData, setData } from "../utils/storage";

function Admin({ onBack }) {
    const [trains, setTrains] = useState([]);
    const [form, setForm] = useState({
        name: "",
        source: "",
        destination: "",
        seats: "",
        fare: ""
    });

    // Load trains on dashboard load
    useEffect(() => {
        setTrains(getData("trains"));
    }, []);

    const addTrain = () => {
        if (Object.values(form).some(v => v === "")) {
            alert("Please fill all train details");
            return;
        }

        const existingTrains = getData("trains");

        const newTrain = {
            id: Date.now(),
            name: form.name.trim(),
            // 🔑 normalize route data
            source: form.source.trim().toLowerCase(),
            destination: form.destination.trim().toLowerCase(),
            seats: Number(form.seats),
            fare: Number(form.fare)
        };

        const updated = [...existingTrains, newTrain];

        setTrains(updated);
        setData("trains", updated);

        // Reset form
        setForm({
            name: "",
            source: "",
            destination: "",
            seats: "",
            fare: ""
        });
    };

    const removeTrain = (id) => {
        const updated = trains.filter(t => t.id !== id);
        setTrains(updated);
        setData("trains", updated);
    };

    return (
        <>
            <h3>Manage Trains</h3>

            {/* Add Train Form */}
            <input
                placeholder="Train Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
            />

            <input
                placeholder="Source (eg: hyderabad)"
                value={form.source}
                onChange={e => setForm({ ...form, source: e.target.value })}
            />

            <input
                placeholder="Destination (eg: warangal)"
                value={form.destination}
                onChange={e => setForm({ ...form, destination: e.target.value })}
            />

            <input
                type="number"
                placeholder="Seats"
                value={form.seats}
                onChange={e => setForm({ ...form, seats: e.target.value })}
            />

            <input
                type="number"
                placeholder="Fare"
                value={form.fare}
                onChange={e => setForm({ ...form, fare: e.target.value })}
            />

            <button onClick={addTrain}>Add Train</button>

            <hr />

            {/* Train List */}
            {trains.length === 0 && <p>No trains added yet</p>}

            {trains.map(train => (
                <div key={train.id} style={{ marginBottom: "10px" }}>
                    <b>{train.name}</b><br />
                    {train.source} → {train.destination}<br />
                    Seats: {train.seats} | Fare: ₹{train.fare}
                    <button
                        className="secondary"
                        onClick={() => removeTrain(train.id)}
                    >
                        Delete
                    </button>
                </div>
            ))}

            {/* Logout */}
            <button className="secondary" onClick={onBack}>
                Logout
            </button>
        </>
    );
}

export default Admin;
