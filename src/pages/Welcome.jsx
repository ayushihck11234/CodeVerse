import { useNavigate } from "react-router-dom";

function Welcome() {
    const navigate = useNavigate();

    return (
        <div className="welcome-page">
            <div className="welcome-stars">
                <span>✦</span>
                <span>·</span>
                <span>✦</span>
                <span>·</span>
                <span>✦</span>
                <span>·</span>
            </div>

            <div className="welcome-card">
                <div className="welcome-label">
                    CODEVERSE
                </div>

                <h1>
                    JOURNEY
                    <br />
                    OF A
                    <br />
                    PROGRAMMER
                </h1>

                <p>
                    Learn. Build. Explore.
                    <br />
                    Become the programmer.
                </p>

                <button
                    className="start-button"
                    onClick={() => navigate("/campus")}
                >
                    START JOURNEY →
                </button>

                <div className="welcome-controls">
                    <span>W A S D</span>
                    <span>MOVE</span>
                    <span>E</span>
                    <span>INTERACT</span>
                </div>
            </div>

            <div className="welcome-footer">
                CODEVERSE v1.0 • LEARN THROUGH ADVENTURE
            </div>
        </div>
    );
}

export default Welcome;