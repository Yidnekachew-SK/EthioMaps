import { useState, useEffect } from "react"
import Button from "../components/button";
import UploadFile from "./upload";
import {X} from 'lucide-react';
import '../styles/tableStyles.css';

const HandleDelete = async (id, fileType, onSuccess) => {
    const confirmed = window.confirm(`Are you sure you want to delete this file?`);

    if (!confirmed) return;

    try {
        const endpoint = fileType === "tiff" ? "tiff" : "json";

        const response = await fetch(`http://localhost:3000/files/${endpoint}/${id}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to delete file");
        }

        alert(data.message);
        onSuccess();

    } catch (error) {
        console.error("Delete error:", error);
        alert(error.message);
    }
};

export function RasterDataTable() {
    const [tiffData, setTiffData] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(false);

    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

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
    }, [refresh]);

    if (loading) { return <p>Loading GeoTIFF files information...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return(
        <>
            {tiffData.length === 0 ? (
                <p>No TIFF files found.</p>
            ) : (!showUpdateForm &&
                <div className="tableContainer">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Original Name</th>
                                <th>File Size</th>
                                <th>File Path</th>
                                <th>Uploaded At</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody>
                            { tiffData.map(( data) => (
                                <tr key={data.id}>
                                    <td className="dimColor">{data.id}</td>
                                    <td>{data.name}</td>
                                    <td>{data.originalName}</td>
                                    <td>
                                        {`${data.fileSizeInMb} Mb`}
                                    </td>
                                    <td className="dimColor">{data.filePath}</td>
                                    <td>
                                        {new Date(data.createdAt).toLocaleString()}
                                    </td>
                                    <td><Button key={data.id} type={'button'} name={'Update'} 
                                        className={'updateButton'}
                                        onClick={() => {
                                            setSelectedFile({ id: data.id, name: data.name, type: "tiff" });
                                            setShowUpdateForm(true);
                                        }}
                                    /></td>
                                    <td><Button key={data.id} type={'button'} name={'Delete'} 
                                        className={'deleteButton'} 
                                        onClick={() => HandleDelete(data.id, "tiff", () => setRefresh(prev => !prev))}/>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showUpdateForm && selectedFile && (
                <div className="uploadSection">
                    <X onClick={() => setShowUpdateForm(false)} className="closeIcon" />
                    <UploadFile
                        isUpdate={true}
                        fileId={selectedFile.id}
                        initialFileName={selectedFile.name}
                        fileType={selectedFile.type}
                        onClose={() => setShowUpdateForm(false)}
                        onSuccess={() => setRefresh(prev => !prev)}
                    />
                </div>
            )}
        </>
    )
}

export function VectorDataTable() {
    const [jsonData, setJsonData] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(false);

    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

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
    }, [refresh]);

    if (loading) { return <p>Loading GeoJSON files information...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return(
        <>
           {jsonData.length === 0 ? (
                <p>No TIFF files found.</p>
            ) : (!showUpdateForm &&
                <div className="tableContainer">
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
                                <tr key={data.id}>
                                    <td className="dimColor">{ data.id}</td>
                                    <td>{data.name}</td>
                                    <td>{data.type}</td>
                                    <td className="dimColor">
                                        {data.tableName}
                                    </td>
                                    <td>{`${data.fileSizeInKb} Kb`}</td>
                                    <td>
                                        {new Date(data.createdAt).toLocaleString()}
                                    </td>
                                    <td><Button key={data.id} type={'button'} name={'Update'} 
                                        className={'updateButton'}
                                        onClick={() => {
                                            setSelectedFile({ id: data.id, name: data.name, type: "json" });
                                            setShowUpdateForm(true);
                                        }}
                                    /></td>
                                    <td><Button key={data.id} type={'button'} name={'Delete'} 
                                        className={'deleteButton'} 
                                        onClick={() => HandleDelete(data.id, "json", () => setRefresh(prev => !prev))}/>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {showUpdateForm && selectedFile && (
                <div className="uploadSection">
                    <X onClick={() => setShowUpdateForm(false)} className="closeIcon" />
                    <UploadFile
                        isUpdate={true}
                        fileId={selectedFile.id}
                        initialFileName={selectedFile.name}
                        fileType={selectedFile.type}
                        onClose={() => setShowUpdateForm(false)}
                        onSuccess={() => setRefresh(prev => !prev)}
                    />
                </div>
            )}
        </>
    )
}
