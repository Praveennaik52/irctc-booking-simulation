function Auth({ newUser, existingUser, back }) {
    return (
        <>
            <h3>Login</h3>
            <button onClick={existingUser}>Existing User</button>
            <button onClick={newUser}>New User</button>
            <button className="secondary" onClick={back}>Back</button>
        </>
    );
}

export default Auth;
