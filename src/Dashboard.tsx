import { useState } from "react";

import Header from "./components/Header";
import SensorGrid from "./components/SensorGrid";
import SensorCard from "./components/SensorCard";
import StatsBar from "./components/StatsBar";

type SensorType = 'temperature' | 'humidity' | 'wind'
type SensorStatus = 'active' | 'warning' | 'offline'

interface Sensor {
    id: string
    type: SensorType
    value: number
    status: SensorStatus
}

const initialSensors: Sensor[] = [
    {
        id: '1',
        type: 'temperature',
        value: 22.5,
        status: 'active'
    },
    {
        id: '2',
        type: 'humidity',
        value: 65,
        status: 'active',
    },
    {
        id: '3',
        type: 'wind',
        value: 4.2,
        status: 'warning',
    },
]

function Dashboard() {
    const [sensors, setSensors] = useState<Sensor[]>(initialSensors)

    return(
        <div>
            <Header onAdd={() => {}} />
            <SensorGrid>
                {sensors.map((sensor) =>(
                    <SensorCard
                    key={sensor.id}
                    sensor={sensor}
                    onChange={() => {}}
                    onRemove={() => {}}
                    onStatusChange={()=>{}}
                    />
                ))}
            </SensorGrid>

            <StatsBar
                total={sensors.length}
                averageTemperature={null}
                />
        </div>
    )
}

export default Dashboard