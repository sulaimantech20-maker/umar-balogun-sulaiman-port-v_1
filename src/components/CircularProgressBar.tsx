
type CircularProgressBarProp = {
    progress: number
    size?: number
    strokeWidth?: number
}


export function CircularProgress({
    progress,
    size = 120,
    strokeWidth = 10
}: CircularProgressBarProp) {
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const offset = circumference - ( progress / 100 ) * circumference

    return (
        <div
        style={{
            width: size,
            height: size,
            position: "relative"
        }}
        >

            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                style={{transform: "rotate(-90deg)"}}
            >
                <circle 
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth={strokeWidth}
                />

                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="stroke-colortext-two"
                />
            </svg>
            {/* Percentage */}
            <span
                style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
                fontWeight: 600,
                }}
            >
                {progress}%
            </span>
        </div>
    )
}