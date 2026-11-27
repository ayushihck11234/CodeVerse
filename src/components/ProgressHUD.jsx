import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { missions } from "../data/missions";

function ProgressHUD() {
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [completedMissions, setCompletedMissions] = useState([]);

    useEffect(() => {
        const savedStudent = JSON.parse(
            localStorage.getItem("codeverseStudent") || "null"
        );

        const completed = JSON.parse(
            localStorage.getItem("completedMissions") || "[]"
        );

        setStudent(savedStudent);
        setCompletedMissions(completed);
    }, []);

    const completedMissionData = missions.filter((mission) =>
        completedMissions.includes(mission.id)
    );

    const totalXP = completedMissionData.reduce(
        (total, mission) => total + mission.xp,
        0
    );

    const level = Math.floor(totalXP / 200) + 1;
    const currentXP = totalXP % 200;
    const xpPercentage = (currentXP / 200) * 100;

    const domains = [
        {
            name: "WEB",
            domain: "Web Development"
        },
        {
            name: "CYBER",
            domain: "Cybersecurity"
        },
        {
            name: "AI/ML",
            domain: "AI / ML"
        },
        {
            name: "DEVOPS",
            domain: "DevOps"
        }
    ];

    return (
        <div className="progress-hud">

            <div className="hud-player">
                <div className="hud-avatar">
                    {student?.name
                        ? student.name.charAt(0).toUpperCase()
                        : "P"}
                </div>

                <div>
                    <div className="hud-name">
                        {student?.name || "PROGRAMMER"}
                    </div>

                    <div className="hud-level">
                        LEVEL {level}
                    </div>
                </div>
            </div>

            <div className="hud-xp">
                <div className="hud-xp-text">
                    <span>XP</span>
                    <span>
                        {currentXP} / 200
                    </span>
                </div>

                <div className="hud-xp-bar">
                    <div
                        className="hud-xp-fill"
                        style={{
                            width: `${xpPercentage}%`
                        }}
                    ></div>
                </div>
            </div>

            <div className="hud-domains">
                {domains.map((item) => {
                    const completed = missions.filter(
                        (mission) =>
                            mission.domain === item.domain &&
                            completedMissions.includes(
                                mission.id
                            )
                    ).length;

                    return (
                        <div
                            className="hud-domain"
                            key={item.domain}
                        >
                            <span>{item.name}</span>
                            <strong>{completed}/10</strong>
                        </div>
                    );
                })}
            </div>

            <button
                className="hud-profile-button"
                onClick={() => navigate("/profile")}
            >
                PROFILE
            </button>

        </div>
    );
}

export default ProgressHUD;