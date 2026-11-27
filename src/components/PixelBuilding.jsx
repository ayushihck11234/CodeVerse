function PixelBuilding({ x, y, width, height, label }) {
    return (
        <div
            className="pixel-building"
            style={{
                left: `${x}px`,
                top: `${y}px`,
                width: `${width}px`,
                height: `${height}px`
            }}
        >
            <div className="building-label">
                {label}
            </div>
        </div>
    );
}

export default PixelBuilding;