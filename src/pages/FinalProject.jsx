import { useNavigate } from "react-router-dom";
import { generateProjectData } from "../utils/projectGenerator";

function FinalProject() {
    const navigate = useNavigate();
    const project = generateProjectData();

    const technologies = [
        {
            name: "React",
            description: "Interactive frontend interface"
        },
        {
            name: "Vite",
            description: "Fast development environment"
        },
        {
            name: "Express",
            description: "Backend API layer"
        },
        {
            name: "MongoDB",
            description: "Persistent progress storage"
        },
        {
            name: "REST APIs",
            description: "Real-world data integration"
        },
        {
            name: "Cybersecurity",
            description: "Security analysis and SOC concepts"
        },
        {
            name: "AI / ML",
            description: "Practical intelligent features"
        },
        {
            name: "DevOps",
            description: "Git, CI/CD and deployment concepts"
        }
    ];

    const isComplete = project.completionPercentage === 100;

    return (
        <div className="final-project-page">
            <div className="final-project-container">

                <button
                    className="pixel-button"
                    onClick={() => navigate("/project-assembly")}
                >
                    ← PROJECT ASSEMBLY
                </button>

                <section className="final-hero">

                    <div className="final-hero-label">
                        CODEVERSE CAPSTONE
                    </div>

                    <h1>{project.projectName}</h1>

                    <p className="final-hero-subtitle">
                        Your programming journey has been assembled
                        into one project.
                    </p>

                    <div className="project-status">
                        {isComplete
                            ? "★ PROJECT COMPLETED ★"
                            : "PROJECT IN PROGRESS"}
                    </div>

                </section>

                <section className="final-progress">

                    <div className="final-progress-info">
                        <span>OVERALL PROJECT PROGRESS</span>

                        <strong>
                            {project.completionPercentage}%
                        </strong>
                    </div>

                    <div className="final-progress-bar">
                        <div
                            style={{
                                width: `${project.completionPercentage}%`
                            }}
                        ></div>
                    </div>

                    <p>
                        {project.completedMissions} of{" "}
                        {project.totalMissions} missions completed
                    </p>

                </section>

                <section className="technology-grid">

                    {technologies.map((technology) => (
                        <div
                            className="technology-card"
                            key={technology.name}
                        >
                            <h3>{technology.name}</h3>

                            <p>{technology.description}</p>
                        </div>
                    ))}

                </section>

                <section className="project-summary">

                    <div className="summary-card">
                        <div className="summary-value">
                            {project.completedMissions}
                        </div>

                        <div className="summary-label">
                            MISSIONS COMPLETED
                        </div>
                    </div>

                    <div className="summary-card">
                        <div className="summary-value">
                            {project.totalXP}
                        </div>

                        <div className="summary-label">
                            TOTAL XP
                        </div>
                    </div>

                    <div className="summary-card">
                        <div className="summary-value">
                            4
                        </div>

                        <div className="summary-label">
                            DOMAINS
                        </div>
                    </div>

                    <div className="summary-card">
                        <div className="summary-value">
                            {project.totalMissions}
                        </div>

                        <div className="summary-label">
                            TOTAL QUESTS
                        </div>
                    </div>

                </section>

                <section className="final-actions">

                    <button
                        className="pixel-button"
                        onClick={() => navigate("/coding-lab")}
                    >
                        EXPLORE MISSIONS
                    </button>

                    <button
                        className="start-button"
                        onClick={() => navigate("/campus")}
                    >
                        RETURN TO CAMPUS →
                    </button>

                </section>

            </div>
        </div>
    );
}

export default FinalProject;