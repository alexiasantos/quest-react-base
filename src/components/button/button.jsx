
const Button = ({label, mostrarLabel}) => {
    return (
        <button onClick={() => mostrarLabel(label)}>
            {label}
        </button>
    )
}

export default Button;