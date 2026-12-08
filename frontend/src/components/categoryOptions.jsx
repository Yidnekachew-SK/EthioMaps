
function CategoryOptions({name, options, className}) {
    return (
        <div className={className}>
            {options.map((option, index) => (
                <div key={index} className="checkboxOptions">
                    <input type="checkbox" name={`${name}-${option}`} />
                    <p>{option}</p>
                </div>
            ))}
        </div>
    )
}

export default CategoryOptions