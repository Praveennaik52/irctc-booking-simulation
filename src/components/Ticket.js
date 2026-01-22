function Ticket({ onExit }) {
    return (
        <>
            <h3>Ticket Confirmed</h3>
            <p>Status: CONFIRMED</p>

            <button onClick={onExit}>
                Exit to Home
            </button>
        </>
    );
}

export default Ticket;
