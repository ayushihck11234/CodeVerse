import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PixelCampus from "../components/PixelCampus";
import ProgressHUD from "../components/ProgressHUD";
import { loadStudentProgress } from "../utils/loadProgress";

function Campus() {
    const navigate = useNavigate();

    const [player, setPlayer] = useState({
        x: 430,
        y: 450
    });

    const [nearBuilding, setNearBuilding] = useState(null);

    const buildings = [
        {
            id: "classroom",
            label: "CLASSROOM",
            x: 120,
            y: 120,
            width: 220,
            height: 150,
            route: "/classroom"
        },
        {
            id: "coding-lab",
            label: "CODING LAB",
            x: 650,
            y: 120,
            width: 220,
            height: 150,
            route: "/coding-lab"
        }
    ];

    useEffect(() => {
        loadStudentProgress();
    }, []);

    useEffect(() => {
        const handleKeyDown = (event) => {
            const key = event.key.toLowerCase();

            if (key === "e" && nearBuilding) {
                navigate(nearBuilding.route);
                return;
            }

            const movementKeys = [
                "w",
                "a",
                "s",
                "d",
                "arrowup",
                "arrowdown",
                "arrowleft",
                "arrowright"
            ];

            if (!movementKeys.includes(key)) {
                return;
            }

            event.preventDefault();

            const speed = 8;

            setPlayer((current) => {
                let newX = current.x;
                let newY = current.y;

                if (key === "w" || key === "arrowup") {
                    newY -= speed;
                }

                if (key === "s" || key === "arrowdown") {
                    newY += speed;
                }

                if (key === "a" || key === "arrowleft") {
                    newX -= speed;
                }

                if (key === "d" || key === "arrowright") {
                    newX += speed;
                }

                newX = Math.max(20, Math.min(920, newX));
                newY = Math.max(20, Math.min(560, newY));

                return {
                    x: newX,
                    y: newY
                };
            });
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [navigate, nearBuilding]);

    useEffect(() => {
        let closestBuilding = null;
        let closestDistance = Infinity;

        buildings.forEach((building) => {
            const buildingCenterX =
                building.x + building.width / 2;

            const buildingCenterY =
                building.y + building.height / 2;

            const distance = Math.sqrt(
                Math.pow(player.x - buildingCenterX, 2) +
                Math.pow(player.y - buildingCenterY, 2)
            );

            if (
                distance < 180 &&
                distance < closestDistance
            ) {
                closestDistance = distance;
                closestBuilding = building;
            }
        });

        setNearBuilding(closestBuilding);
    }, [player.x, player.y]);

    return (
        <div className="campus-page">
            <ProgressHUD />

            <div className="campus-header">
                <div>
                    <div className="welcome-label">
                        CODEVERSE CAMPUS
                    </div>

                    <h1>
                        EXPLORE THE CAMPUS
                    </h1>
                </div>

                <button
                    className="pixel-button"
                    onClick={() => navigate("/profile")}
                >
                    PROFILE
                </button>
            </div>

            <div className="campus-wrapper">
                <PixelCampus
                    playerX={player.x}
                    playerY={player.y}
                />

                {nearBuilding && (
                    <div className="interaction-prompt">
                        PRESS <strong>E</strong> TO ENTER{" "}
                        {nearBuilding.label}
                    </div>
                )}

                <div className="movement-hint">
                    <strong>W A S D</strong> / ARROWS — MOVE
                    &nbsp;&nbsp; | &nbsp;&nbsp;
                    <strong>E</strong> — INTERACT
                </div>
            </div>
        </div>
    );
}

export default Campus;