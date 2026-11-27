import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { missions } from "../data/missions";
import { projectArtifacts } from "../data/projectArtifacts";
import { getProjectArtifacts } from "../utils/projectArtifacts";
import { generateProjectData } from "../utils/projectGenerator";

function ProjectAssembly() {
    const navigate = useNavigate();

    const [completedMissions, setCompletedMissions] = useState([]);
    const [artifacts, setArtifacts] = useState({});
    const [projectData, setProjectData] = useState(null);

    useEffect(() => {
        const completed = JSON.parse(
            localStorage.getItem("completedMissions") || "[]"
        );

        setCompletedMissions(completed);
        setArtifacts(getProjectArtifacts());
        setProjectData(generateProjectData());
    }, []);

    const domains = [
        {
            name: "Web Development",
            key: "Web Development",
            icon: "🌐"
        },
        {
            name: "Cybersecurity",
            key: "Cybersecurity",
            icon: "🛡️"
        },
        {
            name: "AI / ML",
            key: "AI / ML",
            icon: "🤖"
        },
        {
            name: "DevOps",
            key: "DevOps",
            icon: "⚙️"
        }
    ];

    const getDomainMissions = (domain) => {
        return missions.filter(
            (mission) => mission.domain === domain
        );
    };

    const getDomainArtifacts = (domain) => {
        return projectArtifacts.filter(
            (artifact) => artifact.domain === domain
        );
    };

    const completionPercentage =
        projectData?.completionPercentage || 0;

    return (
        <div className="assembly-page">
            <div className="assembly-container">

                <header className="assembly-header">
                    <div>
                        <div className="assembly-label">
                            PROJECT WORKSHOP
                        </div>

                        <h1>PROJECT ASSEMBLY</h1>

                        <p>
                            Every completed mission adds another
                            component to your final CodeVerse project.
                        </p>
                    </div>

                    <button
                        className="pixel-button"
                        onClick={() => navigate("/coding-lab")}
                    >
                        ← CODING LAB
                    </button>
                </header>

                <section className="assembly-progress">
                    <div>
                        <strong>
                            {completedMissions.length} / {missions.length}
                        </strong>

                        <span> MISSIONS COMPLETED</span>
                    </div>

                    <div>
                        <strong>{completionPercentage}%</strong>

                        <span> PROJECT COMPLETE</span>
                    </div>

                    <div>
                        <strong>
                            {projectData?.totalXP || 0}
                        </strong>

                        <span> XP EARNED</span>
                    </div>
                </section>

                <div className="assembly-progress-track">
                    <div
                        className="assembly-progress-fill"
                        style={{
                            width: `${completionPercentage}%`
                        }}
                    ></div>
                </div>

                <section className="assembly-domains">

                    {domains.map((domain) => {
                        const domainMissions =
                            getDomainMissions(domain.key);

                        const domainArtifacts =
                            getDomainArtifacts(domain.key);

                        const completedCount =
                            domainMissions.filter((mission) =>
                                completedMissions.includes(
                                    mission.id
                                )
                            ).length;

                        return (
                            <div
                                className="assembly-domain"
                                key={domain.key}
                            >
                                <div className="assembly-domain-header">
                                    <div>
                                        <span className="domain-icon">
                                            {domain.icon}
                                        </span>

                                        <div>
                                            <h2>{domain.name}</h2>

                                            <p>
                                                {completedCount} /{" "}
                                                {domainMissions.length}{" "}
                                                missions complete
                                            </p>
                                        </div>
                                    </div>

                                    <span className="domain-percent">
                                        {domainMissions.length > 0
                                            ? Math.round(
                                                  (completedCount /
                                                      domainMissions.length) *
                                                      100
                                              )
                                            : 0}
                                        %
                                    </span>
                                </div>

                                <div className="artifact-grid">

                                    {domainArtifacts.map(
                                        (artifact) => {
                                            const unlocked =
                                                Boolean(
                                                    artifacts[
                                                        artifact.id
                                                    ]
                                                );

                                            return (
                                                <div
                                                    className={`artifact-card ${
                                                        unlocked
                                                            ? "artifact-unlocked"
                                                            : "artifact-locked"
                                                    }`}
                                                    key={artifact.id}
                                                >
                                                    <div className="artifact-status">
                                                        {unlocked
                                                            ? "✓ BUILT"
                                                            : "🔒 LOCKED"}
                                                    </div>

                                                    <h3 className="artifact-title">
                                                        {artifact.title}
                                                    </h3>

                                                    <p>
                                                        {
                                                            artifact.description
                                                        }
                                                    </p>

                                                    {unlocked && (
                                                        <div className="artifact-complete">
                                                            COMPONENT
                                                            ADDED
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        }
                                    )}

                                </div>
                            </div>
                        );
                    })}

                </section>

                <section className="final-project-entry">

                    <div>
                        <div className="assembly-entry-label">
                            FINAL DESTINATION
                        </div>

                        <h2>CODEVERSE CAPSTONE</h2>

                        <p>
                            Assemble everything you have learned
                            into one complete programmer project.
                        </p>
                    </div>

                    <button
                        className="start-button"
                        onClick={() => navigate("/final-project")}
                    >
                        VIEW FINAL PROJECT →
                    </button>

                </section>

            </div>
        </div>
    );
}

export default ProjectAssembly;