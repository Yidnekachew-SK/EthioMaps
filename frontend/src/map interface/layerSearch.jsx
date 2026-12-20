import { useState, useEffect } from "react"

function LayerSearch ({ onSelect, searchResultVisibility, setSearchResultVisibility }) {
    const [inputData, setInputData] = useState("");
    const [searchResult, setSearchResult] = useState([]);

    useEffect(() => {
        if (!inputData.trim()) {
            setSearchResult([]);
            setSearchResultVisibility(false);
            return;
        }

        const timer = setTimeout(() => {
            HandleSearch(inputData);
        }, 300);

        return () => clearTimeout(timer);
    }, [inputData]);

    const HandleSearch = async (searchWord) => {

        try {
            const response = await fetch(`http://localhost:3000/map/layers/${searchWord}`);
            const data = await response.json();

            if (!response.ok) {
                setSearchResult([])
                throw new Error(data.message || "Failed to search results");
            }

            setSearchResult(data.data);
            setSearchResultVisibility(true);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="searchSection">
            <input type="text" name="findLayer" className='findLayerInput' placeholder='Find a Layer...'
                value={inputData} 
                onChange={(e) => {
                    setInputData(e.target.value);
                }}
            />

            { searchResultVisibility && (
                <div className="searchDropdown">
                    { searchResult.length === 0 ? 
                        <p className="noSearchResult">No matching Result</p> :
                        (
                            <ul className="searchResult">
                                {searchResult.map((result, index) => (
                                    <li key={index} 
                                        onClick={() => {
                                            onSelect(result.name.toLowerCase(), true);
                                            setInputData("");
                                            setSearchResultVisibility(false);
                                        }} 
                                    >{result.name}</li>
                                ))}
                            </ul>
                        )}
                </div>
            )}
        </div>
    )
}

export default LayerSearch