import { useState, useEffect } from "react";

function Captcha({ onNext, onBack }) {
    const [captcha, setCaptcha] = useState("");
    const [input, setInput] = useState("");

    useEffect(() => generate(), []);

    const generate = () => {
        setCaptcha(
            Math.random().toString(36).substring(2, 7).toUpperCase()
        );
        setInput("");
    };

    const verify = () => {
        if (input === captcha) {
            onNext();
        } else {
            alert("Invalid captcha");
            generate();
        }
    };

    return (
        <>
            <h3>Captcha Verification</h3>

            <div style={{ fontSize: "20px", fontWeight: "bold" }}>
                {captcha}
            </div>

            <input
                placeholder="Enter Captcha"
                value={input}
                onChange={e => setInput(e.target.value.toUpperCase())}
            />

            <div style={{ display: "flex", gap: "10px" }}>
                <button className="secondary" onClick={onBack}>Back</button>
                <button onClick={verify}>Verify</button>
            </div>
        </>
    );
}

export default Captcha;
