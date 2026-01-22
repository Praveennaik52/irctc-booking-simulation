import "./App.css";
import { useState, useEffect } from "react";

import Login from "./components/Login";
import Admin from "./components/Admin";
import SearchTrain from "./components/SearchTrain";
import Availability from "./components/Availability";
import Passenger from "./components/Passenger";
import Captcha from "./components/Captcha";
import Booking from "./components/Booking";
import Ticket from "./components/Ticket";

function App() {
    const [role, setRole] = useState(null);   // ADMIN or USER
    const [step, setStep] = useState(1);      // booking flow step

    // Seed default users (demo purpose)
    useEffect(() => {
        if (!localStorage.getItem("users")) {
            localStorage.setItem(
                "users",
                JSON.stringify([
                    { email: "admin@irctc.com", password: "admin123", role: "ADMIN" },
                    { email: "user@irctc.com", password: "user123", role: "USER" }
                ])
            );
        }
    }, []);

    // Navigation helpers
    const next = () => setStep((s) => s + 1);
    const back = () => setStep((s) => s - 1);
    const logout = () => {
        localStorage.removeItem("currentUser");
        setRole(null);
        setStep(1);
    };

    /* =========================
       1️⃣ FIRST PAGE – LOGIN
       ========================= */
    if (!role) {
        return <Login onAuth={setRole} />;
    }

    /* =========================
       2️⃣ ADMIN FLOW
       ========================= */
    if (role === "ADMIN") {
        return (
            <div className="container">
                <h2>Admin Dashboard</h2>
                <Admin onBack={logout} />
            </div>
        );
    }

    /* =========================
       3️⃣ USER BOOKING FLOW
       ========================= */
    return (
        <div className="container">
            <h2>IRCTC Booking Flow</h2>
            <p style={{ textAlign: "center" }}>
                Step {step} of 6
            </p>

            {step === 1 && <SearchTrain onNext={next} />}

            {step === 2 && (
                <Availability
                    onNext={next}
                    onBack={back}
                />
            )}

            {step === 3 && (
                <Passenger
                    onNext={next}
                    onBack={back}
                />
            )}

            {step === 4 && (
                <Captcha
                    onNext={next}
                    onBack={back}
                />
            )}

            {step === 5 && (
                <Booking
                    onNext={next}
                    onBack={back}
                />
            )}

            {step === 6 && (
                <Ticket
                    onExit={() => setStep(1)}
                />
            )}
        </div>
    );
}

export default App;
