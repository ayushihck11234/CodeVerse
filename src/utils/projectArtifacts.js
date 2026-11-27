export function getProjectArtifacts() {
    return JSON.parse(
        localStorage.getItem("codeverseArtifacts") || "{}"
    );
}

export function addProjectArtifact(artifact) {
    const current = getProjectArtifacts();

    current[artifact.id] = {
        ...artifact,
        completedAt: new Date().toISOString()
    };

    localStorage.setItem(
        "codeverseArtifacts",
        JSON.stringify(current)
    );
}

export function hasProjectArtifact(id) {
    const artifacts = getProjectArtifacts();

    return Boolean(artifacts[id]);
}