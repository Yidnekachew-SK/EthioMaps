function Button({type, name, className, onClick}) {
    return (
        <button type={type} className={className} onClick={onClick}>{name}</button>
    )
}

export default Button