import { useState } from "react";

function Signup({ next, back }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submit = () => {
        if (!email || !password) {
            alert("Fill signup details");
            return;
        }
        next();
    };

    return (
        <>
            <h3>Create Account</h3>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />

            <button className="secondary" onClick={back}>Back</button>
            <button onClick={submit}>Continue</button>
        </>
    );
}

export default Signup;
