import { useState } from "react";
import { getData, setData } from "../utils/storage";

function SearchTrain({ onNext }) {
    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [results, setResults] = useState([]);

    const search = () => {
        if (!source || !destination) {
            alert("Enter source and destination");
            return;
        }

        const trains = getData("trains");

        if (trains.length === 0) {
            alert("No trains available. Ask admin to add trains.");
            return;
        }

        // 🔑 normalize user input
        const src = source.trim().toLowerCase();
        const dest = destination.trim().toLowerCase();

        // 🔑 flexible matching
        const filtered = trains.filter(
            t =>
                t.source.includes(src) &&
                t.destination.includes(dest)
        );

        if (filtered.length === 0) {
            alert("No trains found for this route");
        }

        setResults(filtered);
    };

    const selectTrain = (train) => {
        setData("selectedTrain", train);
        onNext();
    };

    return (
        <>
            <h3>Search Train</h3>

            <input
                placeholder="Source"
                value={source}
                onChange={e => setSource(e.target.value)}
            />

            <input
                placeholder="Destination"
                value={destination}
                onChange={e => setDestination(e.target.value)}
            />

            <button onClick={search}>Search</button>

            {results.map(train => (
                <div key={train.id} style={{ marginTop: "10px" }}>
                    <b>{train.name}</b><br />
                    {train.source} → {train.destination}<br />
                    Seats: {train.seats} | Fare: ₹{train.fare}
                    <button onClick={() => selectTrain(train)}>
                        Select Train
                    </button>
                </div>
            ))}
        </>
    );
}

export default SearchTrain;
