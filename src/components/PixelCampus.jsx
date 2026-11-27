import PixelPlayer from "./PixelPlayer";
import PixelBuilding from "./PixelBuilding";

function PixelCampus({
    playerX = 430,
    playerY = 450
}) {
    return (
        <div className="pixel-campus">
            <div className="campus-ground"></div>

            <div className="campus-path horizontal"></div>
            <div className="campus-path vertical"></div>

            {/* Trees */}
            <div className="pixel-tree tree-1">
                <div className="tree-crown"></div>
                <div className="tree-trunk"></div>
            </div>

            <div className="pixel-tree tree-2">
                <div className="tree-crown"></div>
                <div className="tree-trunk"></div>
            </div>

            <div className="pixel-tree tree-3">
                <div className="tree-crown"></div>
                <div className="tree-trunk"></div>
            </div>

            <div className="pixel-tree tree-4">
                <div className="tree-crown"></div>
                <div className="tree-trunk"></div>
            </div>

            <div className="pixel-tree tree-5">
                <div className="tree-crown"></div>
                <div className="tree-trunk"></div>
            </div>

            <div className="pixel-tree tree-6">
                <div className="tree-crown"></div>
                <div className="tree-trunk"></div>
            </div>

            {/* Classroom */}
            <PixelBuilding
                x={120}
                y={120}
                width={220}
                height={150}
                label="CLASSROOM"
            />

            {/* Coding Lab */}
            <PixelBuilding
                x={650}
                y={120}
                width={220}
                height={150}
                label="CODING LAB"
            />

            {/* Central Plaza */}
            <div className="central-plaza">
                <div className="plaza-title">
                    CODEVERSE
                </div>

                <div className="plaza-subtitle">
                    LEARN • BUILD • COMPLETE
                </div>
            </div>

            {/* Player */}
            <PixelPlayer
                x={playerX}
                y={playerY}
            />
        </div>
    );
}

export default PixelCampus;