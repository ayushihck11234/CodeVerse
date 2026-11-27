import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { missions } from "../data/missions";
import { loadStudentProgress } from "../utils/loadProgress";

function PlayerProfile() {
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [completed, setCompleted] = useState([]);

    useEffect(() => {
        const savedStudent = JSON.parse(
            localStorage.getItem("codeverseStudent") || "null"
        );

        const savedCompleted = JSON.parse(
            localStorage.getItem("completedMissions") || "[]"
        );

        setStudent(savedStudent);
        setCompleted(savedCompleted);

        async function syncProgress() {
            await loadStudentProgress();

            const updatedCompleted = JSON.parse(
                localStorage.getItem(
                    "completedMissions"
                ) || "[]"
            );

            setCompleted(updatedCompleted);
        }

        syncProgress();
    }, []);

    const completedMissionData = missions.filter(
        (mission) => completed.includes(mission.id)
    );

    const totalXP = completedMissionData.reduce(
        (sum, mission) => sum + mission.xp,
        0
    );

    const level =
        Math.floor(totalXP / 200) + 1;

    const domains = [
        {
            name: "Web Development",
            short: "WEB",
            badge: "WEB MASTER"
        },
        {
            name: "Cybersecurity",
            short: "CYBER",
            badge: "CYBER GUARDIAN"
        },
        {
            name: "AI / ML",
            short: "AI",
            badge: "AI EXPLORER"
        },
        {
            name: "DevOps",
            short: "OPS",
            badge: "OPS ENGINEER"
        }
    ];

    return (
        <div className="profile-page">

            <div className="profile-container">

                <button
                    className="back-button"
                    onClick={() => navigate("/coding-lab")}
                >
                    ← BACK TO CODING LAB
                </button>

                {/* Header */}
                <div className="profile-header">

                    <div className="profile-avatar">
                        {student?.name
                            ?.charAt(0)
                            ?.toUpperCase() || "P"}
                    </div>

                    <div>
                        <div className="profile-name">
                            {student?.name ||
                                "PROGRAMMER"}
                        </div>

                        <div className="profile-student-id">
                            STUDENT ID:{" "}
                            {student?.studentId ||
                                "NOT SET"}
                        </div>
                    </div>

                </div>

                {/* Stats */}
                <div className="profile-stats">

                    <div className="profile-stat">
                        <div className="profile-stat-value">
                            {level}
                        </div>

                        <div className="profile-stat-label">
                            LEVEL
                        </div>
                    </div>

                    <div className="profile-stat">
                        <div className="profile-stat-value">
                            {totalXP}
                        </div>

                        <div className="profile-stat-label">
                            TOTAL XP
                        </div>
                    </div>

                    <div className="profile-stat">
                        <div className="profile-stat-value">
                            {completed.length}
                        </div>

                        <div className="profile-stat-label">
                            MISSIONS
                        </div>
                    </div>

                    <div className="profile-stat">
                        <div className="profile-stat-value">
                            {missions.length}
                        </div>

                        <div className="profile-stat-label">
                            TOTAL QUESTS
                        </div>
                    </div>

                </div>

                {/* Domains */}
                <div className="profile-domain-grid">

                    {domains.map((domain) => {

                        const domainMissions =
                            missions.filter(
                                (mission) =>
                                    mission.domain ===
                                    domain.name
                            );

                        const completedCount =
                            domainMissions.filter(
                                (mission) =>
                                    completed.includes(
                                        mission.id
                                    )
                            ).length;

                        const percentage =
                            domainMissions.length === 0
                                ? 0
                                : Math.round(
                                      (completedCount /
                                          domainMissions.length) *
                                          100
                                  );

                        return (
                            <div
                                className="profile-domain-card"
                                key={domain.name}
                            >

                                <div className="profile-domain-info">

                                    <div>
                                        <div className="zone-short">
                                            {domain.short}
                                        </div>

                                        <h2>
                                            {domain.name}
                                        </h2>
                                    </div>

                                    <strong>
                                        {completedCount}/
                                        {domainMissions.length}
                                    </strong>

                                </div>

                                <div className="profile-domain-progress">
                                    <div
                                        style={{
                                            width: `${percentage}%`
                                        }}
                                    />
                                </div>

                                {completedCount >= 3 && (
                                    <div className="badge">
                                        ★ {domain.badge}
                                    </div>
                                )}

                            </div>
                        );
                    })}

                </div>

                {/* Navigation */}
                <div className="final-actions">

                    <button
                        className="zone-button"
                        onClick={() =>
                            navigate("/project-assembly")
                        }
                    >
                        PROJECT ASSEMBLY →
                    </button>

                    <button
                        className="zone-button"
                        onClick={() =>
                            navigate("/final-project")
                        }
                    >
                        FINAL PROJECT →
                    </button>

                </div>

            </div>

        </div>
    );
}

export default PlayerProfile;