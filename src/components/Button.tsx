import '../index.css'

type ButtonProps = {
    variant: "primary" | "danger";
    onClick: ()=> void;
    children: React.ReactNode
    disabled?: boolean;
}

function Button({
    variant,
    onClick,
    children,
    disabled = false,
}: ButtonProps) {
    return(
        <button
        className={`button button--${variant}`}
        onClick={onClick}
        disabled = {disabled}
        >
            {children}
        </button>
    )
}

export default Button;