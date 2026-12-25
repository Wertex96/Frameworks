import {useState} from 'react'
import Button from './components/Button'
import Badge from './components/Badge'
import Stepper from './components/Stepper'
import SensorCard from './components/SensorCard'
import SensorGrid from './components/SensorGrid'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import Dashboard from './Dashboard'

export const App = ()=> {
    const [count, setCount] = useState(0)

    // const [sensor, setSensor] = useState({
    //     id: '1',
    //     type: 'temperature' as const,
    //     value: 22.5,
    //     status: 'active' as const,
    // });
    // const handleSensorChange = (newValue: number) => {
    //     setSensor((prev) => ({ ...prev, value: newValue }));
    // };
    //  const handleRemove = () => {
    //     alert('Удалить датчик');
    // };
    //  const handleStatusChange = () => {
    //     alert('Сменить статус');
    // };
    // const handleAdd = () => {
    //     alert('Добавляем новый датчик')
    // }

return(

    <>
        
        <Dashboard />
    </>
)
}