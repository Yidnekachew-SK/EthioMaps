function CategoryOptions({name, options, className, onOptionSelect, selectedLayers = [], loadingLayer}) {
    return (
        <div className={className}>
            {options.map((option, index) => {
                const isChecked = selectedLayers.includes(option.toLowerCase());
                const isLoading = loadingLayer === option.toLowerCase();

                return (
                    <div key={index} className="checkboxOptions">
                        <input type="checkbox" name={`${name}-${option}`} checked={isChecked} disabled={isLoading} 
                            onChange={(e) => onOptionSelect(option.toLowerCase(), e.target.checked)} />
                        <p>{option}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default CategoryOptions