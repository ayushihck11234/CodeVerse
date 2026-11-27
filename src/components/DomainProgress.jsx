import { useMemo } from "react";
import { missions } from "../data/missions";

function DomainProgress() {
    const completed = useMemo(() => {
        return JSON.parse(
            localStorage.getItem("completedMissions") || "[]"
        );
    }, []);

    const domains = [
        {
            name: "Web Development",
            shortName: "WEB",
            icon: "WEB"
        },
        {
            name: "Cybersecurity",
            shortName: "CYBER",
            icon: "CYBER"
        },
        {
            name: "AI / ML",
            shortName: "AI",
            icon: "AI"
        },
        {
            name: "DevOps",
            shortName: "OPS",
            icon: "OPS"
        }
    ];

    return (
        <div className="domain-progress">
            {domains.map((domain) => {
                const domainMissions = missions.filter(
                    (mission) =>
                        mission.domain === domain.name
                );

                const completedCount =
                    domainMissions.filter((mission) =>
                        completed.includes(mission.id)
                    ).length;

                const percentage =
                    domainMissions.length === 0
                        ? 0
                        : (completedCount /
                              domainMissions.length) *
                          100;

                let status = "EXPLORING";

                if (
                    completedCount ===
                    domainMissions.length
                ) {
                    status = "COMPLETE";
                } else if (completedCount >= 7) {
                    status = "MASTERED";
                } else if (completedCount >= 3) {
                    status = "BADGE EARNED";
                }

                return (
                    <div
                        className="domain-progress-card"
                        key={domain.name}
                    >
                        <div className="zone-icon">
                            {domain.icon}
                        </div>

                        <div className="zone-content">
                            <div className="zone-top">
                                <div>
                                    <div className="zone-short">
                                        {domain.shortName}
                                    </div>

                                    <h2>
                                        {domain.name}
                                    </h2>
                                </div>

                                <div className="zone-status">
                                    {status}
                                </div>
                            </div>

                            <div className="zone-progress-info">
                                <span>
                                    {completedCount}/
                                    {domainMissions.length}{" "}
                                    MISSIONS
                                </span>

                                <span>
                                    {Math.round(
                                        percentage
                                    )}
                                    %
                                </span>
                            </div>

                            <div className="zone-progress">
                                <div
                                    style={{
                                        width: `${percentage}%`
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default DomainProgress;