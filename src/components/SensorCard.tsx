import Button from './Button';
import Badge from './Badge'
import Stepper from './Stepper'
import '../index.css'

type SensorType = 'temperature' | 'humidity' | 'wind';

type SensorStatus = 'active' | 'warning' | 'offline'

interface Sensor {
    id: string;
    type: SensorType;
    value: number;
    status: SensorStatus
}

interface SensorCardProps {
    sensor: Sensor;
    onChange: (value:number) => void
    onRemove: () => void
    onStatusChange: () => void
}

const sensorConfig = {
    temperature: {
        title: 'Температура',
        unit: 'C',
        min: -50,
        max: 60,
        step: 0.5,
    },
    humidity: {
        title: 'Влажность',
        unit: '%',
        min: 0,
        max: 100,
        step: 1,
    },
    wind: {
        title: 'Ветер',
        unit: 'м/с',
        min: 0,
        max: 50,
        step: 0.1,
    },
}

function SensorCard({
    sensor,
    onChange,
    onRemove,
    onStatusChange,
}: SensorCardProps) {
    const config = sensorConfig[sensor.type]

    return (
        <div className='sensor-card'>
            <div className='sensor-card__header'>
                <h3>{config.title}</h3>
                <button
                type='button'
                className='sensor-card__status'
                onClick={onStatusChange}>
                    <Badge status={sensor.status}></Badge>
                </button>
            </div>
            <div className='sensor-card__value'>
                {sensor.value} {config.unit}
            </div>
            <Stepper 
            value={sensor.value}
            onChange={onChange}
            min={config.min}
            max={config.max}
            step={config.step}
            />

            <Button variant='danger' onClick={onRemove}>
                Удалить
            </Button>
        </div>
    )
}

export default SensorCard