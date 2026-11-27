import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Campus from "./pages/Campus";
import Classroom from "./pages/Classroom";
import CodingLab from "./pages/CodingLab";
import DomainMissions from "./pages/DomainMissions";
import Mission from "./pages/Mission";
import PlayerProfile from "./pages/PlayerProfile";
import ProjectAssembly from "./pages/ProjectAssembly";
import FinalProject from "./pages/FinalProject";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Main Journey */}
                <Route
                    path="/"
                    element={<Welcome />}
                />

                <Route
                    path="/campus"
                    element={<Campus />}
                />

                {/* Classroom */}
                <Route
                    path="/classroom"
                    element={<Classroom />}
                />

                {/* Coding Lab */}
                <Route
                    path="/coding-lab"
                    element={<CodingLab />}
                />

                {/* Domain Missions */}
                <Route
                    path="/coding-lab/:domain"
                    element={<DomainMissions />}
                />

                {/* Individual Mission */}
                <Route
                    path="/mission/:missionId"
                    element={<Mission />}
                />

                {/* Player */}
                <Route
                    path="/profile"
                    element={<PlayerProfile />}
                />

                {/* Project */}
                <Route
                    path="/project-assembly"
                    element={<ProjectAssembly />}
                />

                <Route
                    path="/final-project"
                    element={<FinalProject />}
                />

                {/* Fallback */}
                <Route
                    path="*"
                    element={<Welcome />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;