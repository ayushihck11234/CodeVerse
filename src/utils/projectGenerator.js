import { missions } from "../data/missions";
import { getProjectArtifacts } from "./projectArtifacts";

export function generateProjectData() {
    const completedMissions = JSON.parse(
        localStorage.getItem("completedMissions") || "[]"
    );

    const artifacts = getProjectArtifacts();

    const completed = missions.filter((mission) =>
        completedMissions.includes(mission.id)
    );

    const domains = {};

    completed.forEach((mission) => {
        if (!domains[mission.domain]) {
            domains[mission.domain] = [];
        }

        domains[mission.domain].push({
            missionId: mission.id,
            title: mission.title,
            xp: mission.xp,
            artifact:
                Object.values(artifacts).find(
                    (artifact) =>
                        artifact.missionId === mission.id
                )?.title || null
        });
    });

    return {
        projectName: "CodeVerse Capstone",
        generatedAt: new Date().toISOString(),
        totalMissions: missions.length,
        completedMissions: completed.length,

        totalXP: completed.reduce(
            (sum, mission) => sum + mission.xp,
            0
        ),

        completionPercentage: Math.round(
            (completed.length / missions.length) * 100
        ),

        domains
    };
}