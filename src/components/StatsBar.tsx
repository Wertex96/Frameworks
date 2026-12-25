import '../index.css'

interface StatsBarProps {
    total: number;
    averageTemperature: number | null
}

function StatsBar({total, averageTemperature}: StatsBarProps) {
    return (
        <section className='stats-bar'>
            <p>
                Всего датчиков: <strong>{total}</strong>
            </p>
            <p>
                Средняя температура: {''}
                <strong>
                    {averageTemperature === null
                    ? '-'
                    : `${averageTemperature.toFixed(1)} C`}
                </strong>
            </p>
        </section>
    )
}

export default StatsBar