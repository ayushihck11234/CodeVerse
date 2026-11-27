import { useNavigate } from "react-router-dom";

import ProgressHUD from "../components/ProgressHUD";
import QuestMaster from "../components/QuestMaster";
import DomainProgress from "../components/DomainProgress";
import DomainZone from "../components/DomainZone";
import MissionBoard from "../components/MissionBoard";

function CodingLab() {
    const navigate = useNavigate();

    return (
        <div className="coding-lab-page">
            <ProgressHUD />

            <div className="coding-lab-container">

                {/* Header */}
                <div className="lab-header">
                    <div>
                        <div className="lab-label">
                            CODEVERSE CODING LAB
                        </div>

                        <h1>
                            CHOOSE YOUR DOMAIN
                        </h1>

                        <p>
                            Learn practical skills by
                            completing missions and
                            building your project.
                        </p>
                    </div>

                    <button
                        className="back-button"
                        onClick={() => navigate("/campus")}
                    >
                        ← CAMPUS
                    </button>
                </div>

                {/* Quest Master */}
                <QuestMaster />

                {/* Overall Domain Progress */}
                <DomainProgress />

                {/* Four Learning Domains */}
                <div className="domain-zone-grid">

                    <DomainZone
                        domain="Web Development"
                        shortName="WEB"
                        icon="WEB"
                        description="Build interfaces, APIs and full-stack applications."
                    />

                    <DomainZone
                        domain="Cybersecurity"
                        shortName="CYBER"
                        icon="CYBER"
                        description="Analyze logs, security events and defensive systems."
                    />

                    <DomainZone
                        domain="AI / ML"
                        shortName="AI"
                        icon="AI"
                        description="Experiment with models, predictions and intelligent applications."
                    />

                    <DomainZone
                        domain="DevOps"
                        shortName="OPS"
                        icon="OPS"
                        description="Explore automation, containers, CI/CD and deployment."
                    />

                </div>

                {/* Active Missions */}
                <MissionBoard />

                {/* Project Section */}
                <div className="final-project-entry">

                    <div className="assembly-entry-label">
                        PROJECT JOURNEY
                    </div>

                    <h2>
                        BUILD YOUR CODEVERSE PROJECT
                    </h2>

                    <p>
                        Every completed mission contributes
                        an artifact to your final project.
                    </p>

                    <button
                        className="zone-button"
                        onClick={() =>
                            navigate("/project-assembly")
                        }
                    >
                        VIEW PROJECT ASSEMBLY →
                    </button>

                </div>

                {/* Final Project */}
                <div className="final-project-entry">

                    <div className="assembly-entry-label">
                        CAPSTONE
                    </div>

                    <h2>
                        FINAL CODEVERSE PROJECT
                    </h2>

                    <p>
                        See your complete learning journey,
                        technologies and project progress.
                    </p>

                    <button
                        className="zone-button"
                        onClick={() =>
                            navigate("/final-project")
                        }
                    >
                        OPEN FINAL PROJECT →
                    </button>

                </div>

            </div>
        </div>
    );
}

export default CodingLab;