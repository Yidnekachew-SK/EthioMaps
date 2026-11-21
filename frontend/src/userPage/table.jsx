import { useState, useEffect } from "react"
import Button from "../components/button";

export function RasterDataTable() {
    const [tiffData, setTiffData] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTiffFiles = async () => {
            try {
                const response = await fetch("http://localhost:3000/files/tiff");

                if (!response.ok) {
                    throw new Error("Failed to fetch TIFF files Info");
                }

                const data = await response.json();
                setTiffData(data);
            } catch (err) {
                console.error("Error fetching TIFF files:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTiffFiles();
    }, []);

    if (loading) { return <p>Loading TIFF files information...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return(
        <>
            {tiffData.length === 0 ? (
                <p>No TIFF files found.</p>
            ) : (
                <div style={{ overflowX: "auto" }}>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Type</th>
                                <th>File Size</th>
                                <th>File Path</th>
                                <th>Uploaded At</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody>
                            { tiffData.map(( data) => (
                                <tr key={ data.id}>
                                    <td>{ data.id}</td>
                                    <td>{ data.name}</td>
                                    <td>{ data.type}</td>
                                    <td>
                                        { data.fileSizeInMb}
                                    </td>
                                    <td>{ data.filePath}</td>
                                    <td>
                                        {new Date( data.createdAt).toLocaleString()}
                                    </td>
                                    <td><Button type={'button'} name={'Update'} className={'updateButton'}/></td>
                                    <td><Button type={'button'} name={'Delete'} className={'deleteButton'}/></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    )
}

export function VectorDataTable() {
    const [jsonData, setJsonData] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJsonFiles = async () => {
            try {
                const response = await fetch("http://localhost:3000/files/json");

                if (!response.ok) {
                    throw new Error("Failed to fetch JSON files Info");
                }

                const data = await response.json();
                setJsonData(data);
            } catch (err) {
                console.error("Error fetching JSON files:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchJsonFiles();
    }, []);

    if (loading) { return <p>Loading TIFF files information...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return(
        <>
           {jsonData.length === 0 ? (
                <p>No TIFF files found.</p>
            ) : (
                <div style={{ overflowX: "auto" }}>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Type</th>
                                <th>Table Name</th>
                                <th>File Size</th>
                                <th>Uploaded At</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody>
                            { jsonData.map(( data) => (
                                <tr key={ data.id}>
                                    <td>{ data.id}</td>
                                    <td>{ data.name}</td>
                                    <td>{ data.type}</td>
                                    <td>
                                        { data.tableName}
                                    </td>
                                    <td>{ data.fileSizeInKb}</td>
                                    <td>
                                        {new Date( data.createdAt).toLocaleString()}
                                    </td>
                                    <td><Button type={'button'} name={'Update'} className={'updateButton'}/></td>
                                    <td><Button type={'button'} name={'Delete'} className={'deleteButton'}/></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    )
}
