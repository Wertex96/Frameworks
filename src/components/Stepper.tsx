import '../index.css'
type StepperProps = {
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
}
function Stepper ({
    value,
    onChange,
    min,
    max,
    step
}: StepperProps) {
    const handleDecrease = () => {
        onChange(Math.max(min,value - step))
    }
    const handleIncrease = () => {
        onChange(Math.min(max, value + step))
    }
    return(
        <div className='stepper'>
            <button onClick={handleDecrease} disabled={value <= min}>-</button>
            <span>{value}</span>
            <button onClick={handleIncrease} disabled={value >= max}>+</button>
        </div>
    )
}
export default Stepper
