import { useState } from "react";
import { getData, setData } from "../utils/storage";

function Login({ onAuth }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {
        if (!email || !password) {
            alert("Enter email and password");
            return;
        }

        const users = getData("users");
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            alert("Invalid credentials");
            return;
        }

        setData("currentUser", user);
        onAuth(user.role);
    };

    const signup = () => {
        if (!email || !password) {
            alert("Enter email and password");
            return;
        }

        if (email.includes("admin")) {
            alert("Admin signup not allowed");
            return;
        }

        const users = getData("users");
        if (users.find(u => u.email === email)) {
            alert("User already exists");
            return;
        }

        const newUser = { email, password, role: "USER" };
        setData("users", [...users, newUser]);
        setData("currentUser", newUser);
        onAuth("USER");
    };

    return (
        <div className="container">
            <h2>Login</h2>

            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

            <button onClick={login}>Login</button>
            <button className="secondary" onClick={signup}>Signup (User only)</button>

            <p style={{ fontSize: "12px" }}>
                Admin → admin@irctc.com / admin123 <br />
                User → user@irctc.com / user123
            </p>
        </div>
    );
}

export default Login;
