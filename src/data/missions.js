export const missions = [
    // =====================================================
    // WEB DEVELOPMENT — 10 MISSIONS
    // =====================================================

    {
        id: "web-01",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Build Your First Web Page",
        description: "Create the foundation of a personal portfolio website.",
        objective: "Write a basic HTML page containing a heading, paragraph and link.",
        difficulty: "BEGINNER",
        xp: 100,
        type: "BUILD",
        task: "Create an HTML page with a heading, a paragraph introducing yourself, and a link.",
        starterCode: `<h1>My Portfolio</h1>
<p>Hello! I am a programmer.</p>
<a href="https://github.com">My GitHub</a>`,
        expected: "<h1>"
    },

    {
        id: "web-02",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Style the Interface",
        description: "Give your portfolio its first visual identity.",
        objective: "Use CSS to create a clean and readable interface.",
        difficulty: "BEGINNER",
        xp: 120,
        type: "BUILD",
        task: "Create CSS that changes the background, text color, spacing and typography of your portfolio.",
        starterCode: `body {
    background: #111;
    color: white;
    font-family: Arial, sans-serif;
    padding: 40px;
}

h1 {
    font-size: 40px;
}`,
        expected: "color"
    },

    {
        id: "web-03",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Make It Interactive",
        description: "Add JavaScript interaction to your website.",
        objective: "Create a button that changes content when clicked.",
        difficulty: "BEGINNER",
        xp: 140,
        type: "BUILD",
        task: "Write JavaScript that responds to a button click and changes a message on the page.",
        starterCode: `const button = document.querySelector("#helloButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
    message.textContent = "Welcome to my portfolio!";
});`,
        expected: "addEventListener"
    },

    {
        id: "web-04",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Build a Contact Form",
        description: "Create a working contact interface for your portfolio.",
        objective: "Build a form with name, email and message fields.",
        difficulty: "BEGINNER",
        xp: 150,
        type: "BUILD",
        task: "Create a semantic contact form containing name, email and message inputs.",
        starterCode: `<form>
    <label>Name</label>
    <input type="text" />

    <label>Email</label>
    <input type="email" />

    <label>Message</label>
    <textarea></textarea>

    <button type="submit">
        Send Message
    </button>
</form>`,
        expected: "<form>"
    },

    {
        id: "web-05",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Fetch Real Data",
        description: "Connect your interface to a real public API.",
        objective: "Fetch user information from a REST API.",
        difficulty: "INTERMEDIATE",
        xp: 180,
        type: "API LAB",
        task: "Call a public REST API and display the returned user information.",
        api: "https://jsonplaceholder.typicode.com/users/1",
        action: "fetch-user"
    },

    {
        id: "web-06",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Build a React Component",
        description: "Convert part of your portfolio into a reusable React component.",
        objective: "Create a reusable component that receives data through props.",
        difficulty: "INTERMEDIATE",
        xp: 180,
        type: "REACT",
        task: "Create a React component called ProjectCard that receives a project title and description through props.",
        starterCode: `function ProjectCard({ title, description }) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    );
}

export default ProjectCard;`,
        expected: "props"
    },

    {
        id: "web-07",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Manage Application State",
        description: "Make your interface respond to changing data.",
        objective: "Use React state to update the UI.",
        difficulty: "INTERMEDIATE",
        xp: 200,
        type: "REACT",
        task: "Create a counter or interaction using React useState.",
        starterCode: `import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            Clicks: {count}
        </button>
    );
}

export default Counter;`,
        expected: "useState"
    },

    {
        id: "web-08",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Connect Frontend and Backend",
        description: "Connect your React interface to an Express API.",
        objective: "Fetch data from your own backend endpoint.",
        difficulty: "ADVANCED",
        xp: 220,
        type: "FULL STACK",
        task: "Write frontend code that requests data from an Express backend using fetch().",
        starterCode: `async function loadData() {
    const response = await fetch(
        "http://localhost:5000/api"
    );

    const data = await response.json();

    console.log(data);
}

loadData();`,
        expected: "fetch"
    },

    {
        id: "web-09",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Store User Data",
        description: "Learn how applications persist information.",
        objective: "Send user information from the frontend to a backend API.",
        difficulty: "ADVANCED",
        xp: 240,
        type: "DATABASE",
        task: "Create a POST request that sends structured JSON data to a backend.",
        starterCode: `fetch("http://localhost:5000/api/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Programmer",
        role: "Student"
    })
});`,
        expected: "POST"
    },

    {
        id: "web-10",
        domain: "Web Development",
        shortDomain: "WEB",
        title: "Assemble Your Web Project",
        description: "Combine your web-development artifacts into a portfolio foundation.",
        objective: "Plan the structure of a complete portfolio application.",
        difficulty: "CAPSTONE",
        xp: 300,
        type: "CAPSTONE",
        task: "Describe how your HTML, CSS, JavaScript, React, API and backend work together to form one portfolio project.",
        starterCode: `Project:
Personal Developer Portfolio

Frontend:
React

Backend:
Express

Database:
MongoDB

Features:
- About
- Projects
- Skills
- Contact
- API integration`,
        expected: "Project"
    },

    // =====================================================
    // CYBERSECURITY — 10 MISSIONS
    // =====================================================

    {
        id: "cyber-01",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Log Detective",
        description: "Investigate authentication logs and identify unusual activity.",
        objective: "Analyze a small security log and count failed login attempts.",
        difficulty: "BEGINNER",
        xp: 120,
        type: "SOC LAB",
        task: "Read the provided log and identify how many failed authentication events occurred.",
        starterCode: `2026-09-01 10:02 LOGIN success user=alex
2026-09-01 10:04 LOGIN failed user=admin
2026-09-01 10:05 LOGIN failed user=admin
2026-09-01 10:07 LOGIN success user=sam
2026-09-01 10:09 LOGIN failed user=admin`,
        expected: "failed"
    },

    {
        id: "cyber-02",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Password Policy Analyzer",
        description: "Evaluate whether passwords satisfy basic security requirements.",
        objective: "Build a simple password-policy checker.",
        difficulty: "BEGINNER",
        xp: 130,
        type: "SECURITY LAB",
        task: "Create a checker that looks for length, uppercase, lowercase, number and special-character requirements.",
        starterCode: `function checkPassword(password) {
    const result = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    return result;
}`,
        expected: "password"
    },

    {
        id: "cyber-03",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "HTTP Header Inspector",
        description: "Understand defensive HTTP security headers.",
        objective: "Inspect a set of HTTP headers and identify useful security controls.",
        difficulty: "BEGINNER",
        xp: 140,
        type: "WEB SECURITY",
        task: "Identify security-related headers such as Content-Security-Policy and X-Content-Type-Options.",
        starterCode: `Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin
Strict-Transport-Security: max-age=31536000`,
        expected: "Content-Security-Policy"
    },

    {
        id: "cyber-04",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Suspicious Login Detector",
        description: "Detect repeated failed login activity from logs.",
        objective: "Find accounts or IP addresses generating repeated failures.",
        difficulty: "INTERMEDIATE",
        xp: 160,
        type: "SOC LAB",
        task: "Write logic that counts failed login events and flags values that cross a defined threshold.",
        starterCode: `const failedAttempts = {
    "192.168.1.10": 2,
    "192.168.1.20": 7,
    "192.168.1.30": 1
};

const threshold = 5;`,
        expected: "threshold"
    },

    {
        id: "cyber-05",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "File Permission Auditor",
        description: "Learn why restrictive file permissions matter.",
        objective: "Identify files with overly broad permissions.",
        difficulty: "INTERMEDIATE",
        xp: 170,
        type: "LINUX SECURITY",
        task: "Analyze sample permission values and flag files that allow unnecessary write access.",
        starterCode: `const files = [
    { name: "config.txt", permission: "644" },
    { name: "script.sh", permission: "755" },
    { name: "secret.txt", permission: "666" }
];

const risky = files.filter(
    file => file.permission === "666"
);`,
        expected: "permission"
    },

    {
        id: "cyber-06",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Security Event Classifier",
        description: "Classify security events into useful SOC categories.",
        objective: "Separate normal activity from warning and critical events.",
        difficulty: "INTERMEDIATE",
        xp: 180,
        type: "SOC LAB",
        task: "Create rules that classify events according to their severity.",
        starterCode: `const event = {
    type: "multiple_failed_logins",
    count: 8
};

let severity = "INFO";

if (event.count >= 5) {
    severity = "WARNING";
}

console.log(severity);`,
        expected: "severity"
    },

    {
        id: "cyber-07",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "CVE Explorer",
        description: "Explore publicly documented vulnerability information.",
        objective: "Search the NVD vulnerability database using a keyword.",
        difficulty: "INTERMEDIATE",
        xp: 200,
        type: "API LAB",
        task: "Search the National Vulnerability Database and inspect returned CVE identifiers.",
        action: "cve-search"
    },

    {
        id: "cyber-08",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Network Log Analyzer",
        description: "Analyze defensive network logs for unusual patterns.",
        objective: "Count repeated connections and identify high-frequency sources.",
        difficulty: "ADVANCED",
        xp: 220,
        type: "SOC LAB",
        task: "Process sample network events and determine which source generated the most connections.",
        starterCode: `const events = [
    { source: "10.0.0.4", port: 443 },
    { source: "10.0.0.7", port: 80 },
    { source: "10.0.0.4", port: 443 },
    { source: "10.0.0.4", port: 22 },
    { source: "10.0.0.7", port: 80 }
];

const counts = {};`,
        expected: "counts"
    },

    {
        id: "cyber-09",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Incident Timeline",
        description: "Turn security events into a chronological incident timeline.",
        objective: "Sort events by timestamp and summarize what happened.",
        difficulty: "ADVANCED",
        xp: 240,
        type: "INCIDENT RESPONSE",
        task: "Create a chronological sequence from sample security events.",
        starterCode: `const events = [
    { time: "10:15", event: "Alert" },
    { time: "10:05", event: "Login failure" },
    { time: "10:10", event: "Account lock" }
];

events.sort((a, b) =>
    a.time.localeCompare(b.time)
);`,
        expected: "sort"
    },

    {
        id: "cyber-10",
        domain: "Cybersecurity",
        shortDomain: "CYBER",
        title: "Mini SOC Dashboard",
        description: "Combine security events into a defensive monitoring dashboard.",
        objective: "Design a dashboard showing event counts, severity and recent alerts.",
        difficulty: "CAPSTONE",
        xp: 300,
        type: "CAPSTONE",
        task: "Describe the components of a small SOC dashboard and explain what each metric tells an analyst.",
        starterCode: `Mini SOC Dashboard

Metrics:
- Total Events
- Failed Logins
- Warnings
- Critical Events
- Recent Alerts

Panels:
- Event Timeline
- Top Sources
- Severity Distribution`,
        expected: "Dashboard"
    },

    // =====================================================
    // AI / ML — 10 MISSIONS
    // =====================================================

    {
        id: "aiml-01",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Text Classifier",
        description: "Build a simple text classification system.",
        objective: "Classify text into a technical category.",
        difficulty: "BEGINNER",
        xp: 140,
        type: "AI LAB",
        task: "Enter text and let the classifier identify whether it relates to web development, cybersecurity or DevOps.",
        action: "text-classifier"
    },

    {
        id: "aiml-02",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Sentiment Detector",
        description: "Experiment with basic sentiment analysis.",
        objective: "Classify text as positive, negative or neutral.",
        difficulty: "BEGINNER",
        xp: 150,
        type: "NLP LAB",
        task: "Enter a sentence and analyze its positive and negative signals.",
        action: "sentiment"
    },

    {
        id: "aiml-03",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "AI Summarizer",
        description: "Learn how long text can be reduced to its core information.",
        objective: "Design the logic of a text summarization feature.",
        difficulty: "INTERMEDIATE",
        xp: 170,
        type: "NLP",
        task: "Explain which sentences or information you would preserve when creating a simple summarizer.",
        starterCode: `function summarize(text) {
    const sentences =
        text.split(".");

    return sentences
        .filter(sentence =>
            sentence.length > 40
        )
        .slice(0, 3);
}`,
        expected: "summarize"
    },

    {
        id: "aiml-04",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Keyword Extractor",
        description: "Extract important words from a piece of text.",
        objective: "Find frequently occurring meaningful words.",
        difficulty: "INTERMEDIATE",
        xp: 170,
        type: "NLP LAB",
        task: "Enter text and extract the most frequent non-stopwords.",
        action: "keywords"
    },

    {
        id: "aiml-05",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Resume Skill Extractor",
        description: "Build a simple AI-assisted resume analysis tool.",
        objective: "Detect technical skills from resume text.",
        difficulty: "INTERMEDIATE",
        xp: 190,
        type: "NLP LAB",
        task: "Paste sample resume text and identify recognized technical skills.",
        action: "resume-skills"
    },

    {
        id: "aiml-06",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Recommendation Engine",
        description: "Create a simple content recommendation system.",
        objective: "Recommend a learning domain based on user interests.",
        difficulty: "INTERMEDIATE",
        xp: 200,
        type: "AI LAB",
        task: "Describe your interests and let the system recommend a technology path.",
        action: "recommendation"
    },

    {
        id: "aiml-07",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Image Classifier",
        description: "Understand the workflow behind image classification.",
        objective: "Design a basic image classification pipeline.",
        difficulty: "ADVANCED",
        xp: 220,
        type: "COMPUTER VISION",
        task: "Describe the steps required to classify images: dataset, preprocessing, training, evaluation and prediction.",
        starterCode: `Image Classification Pipeline

1. Collect dataset
2. Resize images
3. Normalize data
4. Train model
5. Evaluate model
6. Predict new images`,
        expected: "dataset"
    },

    {
        id: "aiml-08",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "AI Chat Assistant",
        description: "Design the architecture of a simple AI assistant.",
        objective: "Understand how user input, processing and responses connect.",
        difficulty: "ADVANCED",
        xp: 240,
        type: "AI APPLICATION",
        task: "Describe the components required for a small educational AI chat assistant.",
        starterCode: `User Input
     ↓
Prompt / Processing
     ↓
AI Model
     ↓
Response
     ↓
User Interface`,
        expected: "AI Model"
    },

    {
        id: "aiml-09",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Prediction Lab",
        description: "Understand the basic idea of predictive modeling.",
        objective: "Identify input features, target values and predictions.",
        difficulty: "ADVANCED",
        xp: 250,
        type: "MACHINE LEARNING",
        task: "Design a simple prediction problem and identify its features and target.",
        starterCode: `Example:

Features:
- Study Hours
- Practice Tests
- Attendance

Target:
- Expected Score`,
        expected: "Features"
    },

    {
        id: "aiml-10",
        domain: "AI / ML",
        shortDomain: "AI",
        title: "Mini AI Application",
        description: "Combine your AI learning into one practical application.",
        objective: "Design a small AI-powered feature for CodeVerse.",
        difficulty: "CAPSTONE",
        xp: 300,
        type: "CAPSTONE",
        task: "Describe an AI feature that could improve CodeVerse and explain its input, processing and output.",
        starterCode: `CodeVerse AI Assistant

Input:
Student question

Processing:
Question classification

Output:
Relevant learning resource

Future:
Personalized recommendations`,
        expected: "Input"
    },

    // =====================================================
    // DEVOPS — 10 MISSIONS
    // =====================================================

    {
        id: "devops-01",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Create a Git Repository",
        description: "Learn the foundation of version control.",
        objective: "Understand the basic Git workflow.",
        difficulty: "BEGINNER",
        xp: 120,
        type: "GIT LAB",
        task: "Write the basic commands used to initialize a Git repository and create the first commit.",
        starterCode: `git init
git add .
git commit -m "Initial commit"`,
        expected: "git init"
    },

    {
        id: "devops-02",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Branch and Merge",
        description: "Practice isolated development using Git branches.",
        objective: "Understand how branches support parallel work.",
        difficulty: "BEGINNER",
        xp: 140,
        type: "GIT LAB",
        task: "Describe a simple feature branch workflow and how it is merged into the main branch.",
        starterCode: `git checkout -b feature/profile
git add .
git commit -m "Add profile"
git checkout main
git merge feature/profile`,
        expected: "merge"
    },

    {
        id: "devops-03",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Environment Variables",
        description: "Learn how applications separate configuration from code.",
        objective: "Understand why secrets and configuration should not be hard-coded.",
        difficulty: "BEGINNER",
        xp: 150,
        type: "CONFIGURATION",
        task: "Create a sample environment configuration and access it from Node.js.",
        starterCode: `// .env
PORT=5000
DATABASE_URL=your_database_url

// server.js
const port = process.env.PORT;`,
        expected: "process.env"
    },

    {
        id: "devops-04",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Build Pipeline",
        description: "Understand how source code becomes a deployable application.",
        objective: "Design the stages of a basic build pipeline.",
        difficulty: "INTERMEDIATE",
        xp: 170,
        type: "CI/CD",
        task: "Arrange the stages of a pipeline from source code to a production build.",
        starterCode: `Code
 ↓
Install Dependencies
 ↓
Run Tests
 ↓
Build
 ↓
Package
 ↓
Deploy`,
        expected: "Build"
    },

    {
        id: "devops-05",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Automated Testing",
        description: "Learn why automated tests belong in development pipelines.",
        objective: "Create a simple test plan for an application.",
        difficulty: "INTERMEDIATE",
        xp: 180,
        type: "TESTING",
        task: "Identify unit, integration and end-to-end tests for a web application.",
        starterCode: `Unit Test:
Test one function.

Integration Test:
Test API + database.

End-to-End Test:
Test the complete user flow.`,
        expected: "Unit"
    },

    {
        id: "devops-06",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Dockerize the Application",
        description: "Understand how containers package applications consistently.",
        objective: "Create a basic Dockerfile structure.",
        difficulty: "INTERMEDIATE",
        xp: 200,
        type: "CONTAINERS",
        task: "Write a basic Dockerfile for a Node.js application.",
        starterCode: `FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]`,
        expected: "FROM"
    },

    {
        id: "devops-07",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Continuous Integration",
        description: "Understand how CI automatically validates code changes.",
        objective: "Design a simple CI workflow.",
        difficulty: "ADVANCED",
        xp: 220,
        type: "CI/CD",
        task: "Create a workflow concept that installs dependencies, runs tests and reports the result.",
        starterCode: `name: CI

on:
  push:
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest`,
        expected: "jobs"
    },

    {
        id: "devops-08",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Deployment Configuration",
        description: "Learn the pieces required for deploying an application.",
        objective: "Identify application, environment and deployment settings.",
        difficulty: "ADVANCED",
        xp: 230,
        type: "DEPLOYMENT",
        task: "Design a deployment configuration containing a start command, environment variables and service port.",
        starterCode: `Application:
CodeVerse

Start Command:
npm start

Port:
5000

Environment:
Production`,
        expected: "Production"
    },

    {
        id: "devops-09",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "Workflow Monitor",
        description: "Inspect public GitHub Actions workflow information.",
        objective: "Use the GitHub API to inspect recent workflow runs.",
        difficulty: "ADVANCED",
        xp: 250,
        type: "API LAB",
        task: "Enter a public GitHub repository and inspect its recent workflow runs.",
        action: "github-workflows"
    },

    {
        id: "devops-10",
        domain: "DevOps",
        shortDomain: "OPS",
        title: "DevOps Project",
        description: "Combine version control, testing, containers and CI/CD into one workflow.",
        objective: "Design a complete delivery pipeline for CodeVerse.",
        difficulty: "CAPSTONE",
        xp: 300,
        type: "CAPSTONE",
        task: "Describe how CodeVerse could move from a Git commit through testing and build stages to deployment.",
        starterCode: `Developer
   ↓
Git Commit
   ↓
CI Pipeline
   ↓
Tests
   ↓
Build
   ↓
Docker
   ↓
Deployment
   ↓
Monitoring`,
        expected: "Deployment"
    }
];