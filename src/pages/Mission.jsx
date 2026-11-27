import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { missions } from "../data/missions";
import { projectArtifacts } from "../data/projectArtifacts";
import {
    addProjectArtifact,
    getProjectArtifacts
} from "../utils/projectArtifacts";
import { saveProgress } from "../utils/progressAPI";

function Mission() {
    const { missionId } = useParams();
    const navigate = useNavigate();

    const mission = missions.find(
        (item) => item.id === missionId
    );

    const [input, setInput] = useState("");
    const [code, setCode] = useState(
        mission?.starterCode || ""
    );

    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [xpReward, setXpReward] = useState(0);

    useEffect(() => {
        const completedMissions = JSON.parse(
            localStorage.getItem(
                "completedMissions"
            ) || "[]"
        );

        setCompleted(
            completedMissions.includes(missionId)
        );
    }, [missionId]);

    if (!mission) {
        return (
            <div className="mission-page">
                <div className="mission-container">
                    <h1>MISSION NOT FOUND</h1>

                    <button
                        className="back-button"
                        onClick={() =>
                            navigate("/coding-lab")
                        }
                    >
                        ← BACK TO CODING LAB
                    </button>
                </div>
            </div>
        );
    }

    async function markComplete() {
        const completedMissions = JSON.parse(
            localStorage.getItem(
                "completedMissions"
            ) || "[]"
        );

        if (!completedMissions.includes(mission.id)) {
            completedMissions.push(mission.id);

            localStorage.setItem(
                "completedMissions",
                JSON.stringify(completedMissions)
            );

            const artifact =
                projectArtifacts.find(
                    (item) =>
                        item.missionId === mission.id
                );

            if (artifact) {
                addProjectArtifact(artifact);
            }

            const student = JSON.parse(
                localStorage.getItem(
                    "codeverseStudent"
                ) || "null"
            );

            if (student?.studentId) {
                const artifacts =
                    Object.keys(
                        getProjectArtifacts()
                    );

                try {
                    await saveProgress(
                        student.studentId,
                        completedMissions,
                        artifacts
                    );
                } catch (error) {
                    console.error(
                        "Progress sync failed:",
                        error
                    );
                }
            }

            setXpReward(mission.xp);
        }

        setCompleted(true);
        setResult(
            "MISSION COMPLETE! Artifact unlocked."
        );
    }

    function runCodeMission() {
        if (!code.trim()) {
            setResult(
                "Write some code before running the mission."
            );
            return;
        }

        setResult(
            "Code submitted successfully. Review the output and complete the mission."
        );
    }

    async function runFetchUser() {
        setLoading(true);
        setResult("");

        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users/1"
            );

            if (!response.ok) {
                throw new Error(
                    "API request failed"
                );
            }

            const data = await response.json();

            setResult(
                JSON.stringify(data, null, 2)
            );

            await markComplete();
        } catch (error) {
            setResult(
                `Request failed: ${error.message}`
            );
        } finally {
            setLoading(false);
        }
    }

    async function runCVESearch() {
        if (!input.trim()) {
            setResult(
                "Enter a security keyword, for example: browser"
            );
            return;
        }

        setLoading(true);
        setResult("");

        try {
            const response = await fetch(
                `https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=${encodeURIComponent(
                    input
                )}`
            );

            if (!response.ok) {
                throw new Error(
                    "CVE API request failed"
                );
            }

            const data = await response.json();

            const vulnerabilities =
                (data.vulnerabilities || [])
                    .slice(0, 5)
                    .map(
                        (item) =>
                            item.cve
                                ?.id
                    );

            setResult(
                vulnerabilities.length
                    ? vulnerabilities.join("\n")
                    : "No matching CVEs found."
            );

            await markComplete();
        } catch (error) {
            setResult(
                `Request failed: ${error.message}`
            );
        } finally {
            setLoading(false);
        }
    }

    async function runGitHubWorkflows() {
        if (!input.trim()) {
            setResult(
                "Enter a repository as owner/repository."
            );
            return;
        }

        const parts = input
            .trim()
            .split("/");

        if (parts.length !== 2) {
            setResult(
                "Use this format: owner/repository"
            );
            return;
        }

        setLoading(true);
        setResult("");

        try {
            const [owner, repo] = parts;

            const response = await fetch(
                `https://api.github.com/repos/${encodeURIComponent(
                    owner
                )}/${encodeURIComponent(
                    repo
                )}/actions/runs?per_page=5`
            );

            if (!response.ok) {
                throw new Error(
                    "GitHub API request failed"
                );
            }

            const data = await response.json();

            const runs =
                data.workflow_runs || [];

            if (!runs.length) {
                setResult(
                    "No workflow runs found."
                );
            } else {
                setResult(
                    runs
                        .map(
                            (run) =>
                                `${run.name} — ${run.status} — ${run.conclusion || "running"}`
                        )
                        .join("\n")
                );
            }

            await markComplete();
        } catch (error) {
            setResult(
                `Request failed: ${error.message}`
            );
        } finally {
            setLoading(false);
        }
    }

    function runTextClassifier() {
        const text = input.toLowerCase();

        if (!text.trim()) {
            setResult(
                "Enter some text to classify."
            );
            return;
        }

        let category = "GENERAL";

        if (
            text.includes("html") ||
            text.includes("react") ||
            text.includes("website") ||
            text.includes("javascript")
        ) {
            category = "WEB DEVELOPMENT";
        } else if (
            text.includes("security") ||
            text.includes("log") ||
            text.includes("password") ||
            text.includes("network")
        ) {
            category = "CYBERSECURITY";
        } else if (
            text.includes("docker") ||
            text.includes("deploy") ||
            text.includes("pipeline") ||
            text.includes("github")
        ) {
            category = "DEVOPS";
        }

        setResult(
            `Predicted category: ${category}`
        );
        markComplete();
    }

    function runSentiment() {
        const text = input.toLowerCase();

        if (!text.trim()) {
            setResult(
                "Enter a sentence to analyze."
            );
            return;
        }

        const positiveWords = [
            "good",
            "great",
            "excellent",
            "amazing",
            "love",
            "happy",
            "useful",
            "awesome"
        ];

        const negativeWords = [
            "bad",
            "poor",
            "hate",
            "sad",
            "slow",
            "bug",
            "broken",
            "terrible"
        ];

        const positive = positiveWords.filter(
            (word) => text.includes(word)
        ).length;

        const negative = negativeWords.filter(
            (word) => text.includes(word)
        ).length;

        let sentiment = "NEUTRAL";

        if (positive > negative) {
            sentiment = "POSITIVE";
        } else if (negative > positive) {
            sentiment = "NEGATIVE";
        }

        setResult(
            `Sentiment: ${sentiment}\nPositive signals: ${positive}\nNegative signals: ${negative}`
        );

        markComplete();
    }

    function runKeywords() {
        const words = input
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .split(/\s+/)
            .filter(Boolean);

        if (!words.length) {
            setResult(
                "Enter text to extract keywords."
            );
            return;
        }

        const stopWords = new Set([
            "the",
            "a",
            "an",
            "is",
            "are",
            "and",
            "or",
            "to",
            "of",
            "in",
            "on",
            "for",
            "with",
            "this",
            "that",
            "it",
            "as",
            "be"
        ]);

        const frequency = {};

        words
            .filter(
                (word) =>
                    !stopWords.has(word)
            )
            .forEach((word) => {
                frequency[word] =
                    (frequency[word] || 0) + 1;
            });

        const keywords = Object.entries(
            frequency
        )
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(
                ([word, count]) =>
                    `${word} (${count})`
            );

        setResult(
            keywords.length
                ? keywords.join(", ")
                : "No keywords found."
        );

        markComplete();
    }

    function runResumeSkills() {
        const text = input.toLowerCase();

        const skills = [
            "javascript",
            "react",
            "node",
            "express",
            "python",
            "java",
            "c++",
            "sql",
            "mongodb",
            "git",
            "docker",
            "linux",
            "aws",
            "machine learning",
            "tensorflow",
            "pytorch",
            "cybersecurity"
        ];

        const found = skills.filter(
            (skill) =>
                text.includes(skill)
        );

        setResult(
            found.length
                ? `Detected skills:\n${found.join(
                      "\n"
                  )}`
                : "No listed technical skills detected."
        );

        markComplete();
    }

    function runRecommendation() {
        const text = input.toLowerCase();

        let recommendation =
            "Start with Web Development.";

        if (
            text.includes("security") ||
            text.includes("linux") ||
            text.includes("soc")
        ) {
            recommendation =
                "Recommended path: Cybersecurity";
        } else if (
            text.includes("data") ||
            text.includes("model") ||
            text.includes("prediction")
        ) {
            recommendation =
                "Recommended path: AI / ML";
        } else if (
            text.includes("docker") ||
            text.includes("cloud") ||
            text.includes("deployment")
        ) {
            recommendation =
                "Recommended path: DevOps";
        }

        setResult(recommendation);
        markComplete();
    }

    function handleRun() {
        switch (mission.action) {
            case "fetch-user":
                runFetchUser();
                break;

            case "cve-search":
                runCVESearch();
                break;

            case "github-workflows":
                runGitHubWorkflows();
                break;

            case "text-classifier":
                runTextClassifier();
                break;

            case "sentiment":
                runSentiment();
                break;

            case "keywords":
                runKeywords();
                break;

            case "resume-skills":
                runResumeSkills();
                break;

            case "recommendation":
                runRecommendation();
                break;

            default:
                runCodeMission();
        }
    }

    return (
        <div className="mission-page">

            <div className="mission-container">

                <button
                    className="back-button"
                    onClick={() =>
                        navigate(
                            `/coding-lab/${encodeURIComponent(
                                mission.domain
                            )}`
                        )
                    }
                >
                    ← BACK TO MISSIONS
                </button>

                {/* Header */}
                <div className="mission-header">

                    <div className="mission-header-label">
                        {mission.type}
                    </div>

                    <h1>
                        {mission.title}
                    </h1>

                    <p className="mission-objective">
                        {mission.objective}
                    </p>

                    <div className="mission-reward">
                        REWARD: +{mission.xp} XP
                    </div>

                </div>

                {/* Workspace */}
                <div className="mission-workspace">

                    <div className="code-panel">

                        <div className="panel-title">
                            MISSION TASK
                        </div>

                        <p>
                            {mission.task}
                        </p>

                        {mission.action ? (
                            <div>
                                <textarea
                                    className="live-input"
                                    placeholder={
                                        mission.action ===
                                        "github-workflows"
                                            ? "owner/repository"
                                            : "Enter your input here..."
                                    }
                                    value={input}
                                    onChange={(event) =>
                                        setInput(
                                            event.target
                                                .value
                                        )
                                    }
                                />

                                <button
                                    className="run-button"
                                    onClick={
                                        handleRun
                                    }
                                    disabled={loading}
                                >
                                    {loading
                                        ? "RUNNING..."
                                        : "RUN MISSION →"}
                                </button>
                            </div>
                        ) : (
                            <div>
                                <textarea
                                    className="code-editor"
                                    value={code}
                                    onChange={(event) =>
                                        setCode(
                                            event.target
                                                .value
                                        )
                                    }
                                    spellCheck="false"
                                />

                                <button
                                    className="run-button"
                                    onClick={
                                        handleRun
                                    }
                                >
                                    RUN CODE →
                                </button>
                            </div>
                        )}

                    </div>

                    <div className="result-panel">

                        <div className="panel-title">
                            MISSION OUTPUT
                        </div>

                        <pre className="live-result">
                            {result ||
                                "Your mission output will appear here."}
                        </pre>

                        <button
                            className="complete-button"
                            onClick={markComplete}
                            disabled={completed}
                        >
                            {completed
                                ? "MISSION COMPLETED ✓"
                                : "COMPLETE MISSION + XP"}
                        </button>

                    </div>

                </div>

                {/* XP Popup */}
                {xpReward > 0 && (
                    <div className="xp-popup">
                        +{xpReward} XP
                    </div>
                )}

            </div>

        </div>
    );
}

export default Mission;