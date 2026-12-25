import type { ReactNode } from "react";
import '../index.css'

interface SensorGridProps {
    children: ReactNode
}

function SensorGrid({children}: SensorGridProps) {
    return(
        <div className="sensor-grid">
            {children}
        </div>
    )
}

export default SensorGrid