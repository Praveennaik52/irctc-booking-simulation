import { getData } from "../utils/storage";

function Availability({ onNext, onBack }) {
    const train = getData("selectedTrain");

    return (
        <>
            <h3>Availability</h3>
            <p>{train.name}</p>
            <p>Seats: {train.seats}</p>
            <p>Fare: ₹{train.fare}</p>

            <div style={{ display: "flex", gap: "10px" }}>
                <button className="secondary" onClick={onBack}>Back</button>
                <button onClick={onNext}>Continue</button>
            </div>
        </>
    );
}

export default Availability;
