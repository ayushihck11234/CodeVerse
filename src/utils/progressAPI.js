const API_URL = "http://localhost:5000/api/progress";

export async function getProgress(studentId) {
    const response = await fetch(`${API_URL}/${studentId}`);

    if (!response.ok) {
        throw new Error("Failed to load progress");
    }

    return response.json();
}

export async function saveProgress(
    studentId,
    completedMissions,
    artifacts
) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            studentId,
            completedMissions,
            artifacts
        })
    });

    if (!response.ok) {
        throw new Error("Failed to save progress");
    }

    return response.json();
}