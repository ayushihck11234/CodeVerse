function PixelPlayer({ x = 430, y = 450 }) {
    return (
        <div
            className="pixel-player"
            style={{
                left: `${x}px`,
                top: `${y}px`
            }}
        >
            <div className="player-shadow"></div>

            <div className="player-sprite">
                <div className="player-hair"></div>

                <div className="player-head">
                    <div className="player-eye eye-left"></div>
                    <div className="player-eye eye-right"></div>
                </div>

                <div className="player-body"></div>

                <div className="player-leg leg-left"></div>
                <div className="player-leg leg-right"></div>
            </div>
        </div>
    );
}

export default PixelPlayer;