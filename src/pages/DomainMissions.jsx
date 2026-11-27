import { useNavigate, useParams } from "react-router-dom";

import ProgressHUD from "../components/ProgressHUD";
import { missions } from "../data/missions";

function DomainMissions() {
    const { domain } = useParams();
    const navigate = useNavigate();

    const decodedDomain = decodeURIComponent(domain);

    const completed = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    const domainMissions = missions.filter(
        (mission) => mission.domain === decodedDomain
    );

    return (
        <div className="domain-page">
            <ProgressHUD />

            <div className="domain-page-container">

                <button
                    className="back-button"
                    onClick={() => navigate("/coding-lab")}
                >
                    ← BACK TO CODING LAB
                </button>

                <div className="domain-page-header">
                    <div className="domain-page-label">
                        DOMAIN ZONE
                    </div>

                    <h1>
                        {decodedDomain}
                    </h1>

                    <p>
                        Complete each mission to unlock
                        the next stage of your journey.
                    </p>
                </div>

                <div className="domain-mission-list">

                    {domainMissions.map(
                        (mission, index) => {

                            const isCompleted =
                                completed.includes(
                                    mission.id
                                );

                            const previousMission =
                                domainMissions[index - 1];

                            const isUnlocked =
                                index === 0 ||
                                completed.includes(
                                    previousMission?.id
                                );

                            const isLocked =
                                !isCompleted &&
                                !isUnlocked;

                            return (
                                <div
                                    className={`domain-mission ${
                                        isCompleted
                                            ? "mission-completed"
                                            : ""
                                    } ${
                                        isLocked
                                            ? "mission-locked"
                                            : ""
                                    }`}
                                    key={mission.id}
                                >

                                    <div className="mission-number">
                                        {String(
                                            index + 1
                                        ).padStart(2, "0")}
                                    </div>

                                    <div className="mission-details">

                                        <div className="mission-type">
                                            {mission.type}
                                        </div>

                                        <h2>
                                            {isLocked
                                                ? "LOCKED MISSION"
                                                : mission.title}
                                        </h2>

                                        <p>
                                            {isLocked
                                                ? "Complete the previous mission to unlock this challenge."
                                                : mission.description}
                                        </p>

                                        {!isLocked && (
                                            <div className="mission-reward">
                                                +{mission.xp} XP
                                            </div>
                                        )}

                                    </div>

                                    <button
                                        disabled={isLocked}
                                        onClick={() =>
                                            navigate(
                                                `/mission/${mission.id}`
                                            )
                                        }
                                    >
                                        {isCompleted
                                            ? "REPLAY"
                                            : isLocked
                                            ? "LOCKED"
                                            : "START"}
                                    </button>

                                </div>
                            );
                        }
                    )}

                </div>

            </div>
        </div>
    );
}

export default DomainMissions;