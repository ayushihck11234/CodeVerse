import { useNavigate } from "react-router-dom";
import { missions } from "../data/missions";

function DomainZone({
    domain,
    shortName,
    description,
    icon
}) {
    const navigate = useNavigate();

    const completed = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    const domainMissions = missions.filter(
        (mission) => mission.domain === domain
    );

    const completedCount = domainMissions.filter(
        (mission) => completed.includes(mission.id)
    ).length;

    const percentage =
        domainMissions.length === 0
            ? 0
            : (completedCount / domainMissions.length) * 100;

    let status = "EXPLORING";

    if (completedCount === domainMissions.length) {
        status = "COMPLETE";
    } else if (completedCount >= 7) {
        status = "MASTERED";
    } else if (completedCount >= 3) {
        status = "BADGE EARNED";
    }

    return (
        <div className="domain-zone">
            <div className="zone-icon">
                {icon}
            </div>

            <div className="zone-content">
                <div className="zone-top">
                    <div>
                        <div className="zone-short">
                            {shortName}
                        </div>

                        <h2>
                            {domain}
                        </h2>
                    </div>

                    <div className="zone-status">
                        {status}
                    </div>
                </div>

                <p className="zone-description">
                    {description}
                </p>

                <div className="zone-progress-info">
                    <span>
                        {completedCount}/
                        {domainMissions.length} MISSIONS
                    </span>

                    <span>
                        {Math.round(percentage)}%
                    </span>
                </div>

                <div className="zone-progress">
                    <div
                        style={{
                            width: `${percentage}%`
                        }}
                    />
                </div>

                <button
                    className="zone-button"
                    onClick={() =>
                        navigate(
                            `/coding-lab/${encodeURIComponent(
                                domain
                            )}`
                        )
                    }
                >
                    ENTER ZONE →
                </button>
            </div>
        </div>
    );
}

export default DomainZone;