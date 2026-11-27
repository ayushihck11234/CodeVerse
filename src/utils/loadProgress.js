import { getProgress } from "./progressAPI";
import { projectArtifacts } from "../data/projectArtifacts";

export async function loadStudentProgress() {
    const student = JSON.parse(
        localStorage.getItem("codeverseStudent") || "null"
    );

    if (!student?.studentId) {
        return null;
    }

    try {
        const progress = await getProgress(student.studentId);

        const completedMissions =
            progress.completedMissions || [];

        localStorage.setItem(
            "completedMissions",
            JSON.stringify(completedMissions)
        );

        const restoredArtifacts = {};

        (progress.artifacts || []).forEach((artifactId) => {
            const artifact = projectArtifacts.find(
                (item) => item.id === artifactId
            );

            if (artifact) {
                restoredArtifacts[artifact.id] = artifact;
            }
        });

        localStorage.setItem(
            "codeverseArtifacts",
            JSON.stringify(restoredArtifacts)
        );

        return progress;
    } catch (error) {
        console.error(
            "Progress sync failed. Using local cache.",
            error
        );

        return null;
    }
}