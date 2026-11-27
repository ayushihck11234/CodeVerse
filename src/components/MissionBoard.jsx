import { useNavigate } from "react-router-dom";
import { missions } from "../data/missions";

function MissionBoard() {
    const navigate = useNavigate();

    const completed = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    const availableMissions = missions
        .filter((mission) => !completed.includes(mission.id))
        .slice(0, 6);

    return (
        <div className="mission-board">
            <div className="mission-board-title">
                ACTIVE QUESTS
            </div>

            <div className="mission-board-list">
                {availableMissions.length === 0 ? (
                    <div className="board-mission">
                        <div className="board-mission-info">
                            <h3>
                                ALL QUESTS COMPLETED!
                            </h3>

                            <p>
                                You have completed every
                                available mission.
                            </p>
                        </div>
                    </div>
                ) : (
                    availableMissions.map((mission) => (
                        <div
                            className="board-mission"
                            key={mission.id}
                        >
                            <div className="mission-number">
                                {mission.id
                                    .split("-")[1]
                                    ?.toUpperCase()}
                            </div>

                            <div className="board-mission-info">
                                <div className="mission-type">
                                    {mission.type}
                                </div>

                                <h3>
                                    {mission.title}
                                </h3>

                                <p>
                                    {mission.description}
                                </p>

                                <div className="mission-reward">
                                    +{mission.xp} XP
                                </div>
                            </div>

                            <button
                                className="zone-button"
                                onClick={() =>
                                    navigate(
                                        `/mission/${mission.id}`
                                    )
                                }
                            >
                                ACCEPT →
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default MissionBoard;