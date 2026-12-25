type SensorStatus = "active" | "warning" | "offline"
type BadgeProps = {
    status: SensorStatus
}

const statusConfig: Record<SensorStatus, {
    text:string;
    color:string;
}> = {
    active: {
        text: "Активен",
        color: "green"
    },
    warning: {
        text: "Предупреждение",
        color: "orange"
    },
    offline: {
        text: "не в сети",
        color: "grey"
    },
}

function Badge ({status}: BadgeProps) {
    const config = statusConfig[status]

    return (
        <span style={{color:config.color}}>{config.text}</span>
    )
}

export default Badge;