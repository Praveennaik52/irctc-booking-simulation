import { useState } from "react";

function Booking({ onNext, onBack }) {
    const [mode, setMode] = useState("");
    const [details, setDetails] = useState("");

    const pay = () => {
        if (!mode || !details) {
            alert("Enter payment details");
            return;
        }
        onNext();
    };

    return (
        <>
            <h3>Payment</h3>

            <select value={mode} onChange={e => setMode(e.target.value)}>
                <option value="">Select Payment Method</option>
                <option>UPI</option>
                <option>Card</option>
            </select>

            <input
                placeholder={mode === "UPI" ? "UPI ID" : "Card Number"}
                value={details}
                onChange={e => setDetails(e.target.value)}
            />

            <div style={{ display: "flex", gap: "10px" }}>
                <button className="secondary" onClick={onBack}>Back</button>
                <button onClick={pay}>Pay & Continue</button>
            </div>
        </>
    );
}

export default Booking;
