import React, { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import '../styles/upload.css';

function UploadFile({ isUpdate = false, fileId = null, initialFileName = "", fileType = null, onClose, onSuccess}) {
    const [fileName, setFileName] = useState(initialFileName);
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const {setUser, token, setToken, isLoggedIn, api} = useOutletContext();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isLoggedIn || !token) {
            navigate("/login", { replace: true });
            return;
        }

        if ((!isUpdate && !fileName.trim()) || !file) {
            setMessage("Please enter a file name and select a file.");
            return;
        }

        const formData = new FormData();

        formData.append("fileName", fileName);
        formData.append("file", file);

        try {
            setLoading(true);
            setMessage("");

            let url;
            let method;

            if (isUpdate) {
                url = `${api}/files/${fileType}/${fileId}`;
                method = "PUT";
            } else {
                url = `${api}/files/upload`;
                method = "POST";
            }

            const response = await fetch(url, {
                method: method,
                headers: {
                    Authorization: `Bearer ${token}`,
                    "file-name": file.name
                },
                body: formData
            });

            if (response.status === 401) {
                localStorage.removeItem("token");
                setToken(null);
                setUser(null);
                navigate("/login", { replace: true });
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Operation failed");
            }

            setMessage(data.message);

            if (onSuccess) {
                onSuccess();
            }

            setFileName("");
            setFile(null);
            e.target.reset();

            if (onClose) {
                onClose();
            }

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="uploadFormSection">

                <h2>
                    {isUpdate ? "Update Geospatial File" : "Upload Geospatial File"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="inputGroup">
                        <label>File Name</label>
                        <input
                            type="text"
                            placeholder="Enter file name"
                            value={fileName}
                            onChange={(e) => setFileName(e.target.value)}
                            disabled={isUpdate}
                            required
                        />
                    </div>

                    <div className="inputGroup">
                        <label>Select File</label>
                        <input
                            type="file"
                            accept={
                                fileType === "tiff"
                                    ? ".tif,.tiff"
                                    : fileType === "json"
                                        ? ".geojson,.json"
                                        : ".geojson,.json,.tif,.tiff"
                            }
                            onChange={(e) => setFile(e.target.files[0])}
                            required
                        />
                    </div>

                    {file && (
                        <p className="selected-file">
                            Selected: {file.name}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Processing..."
                            : isUpdate
                                ? "Update File"
                                : "Upload File"}
                    </button>

                    {message && (
                        <p className="upload-message">{message}</p>
                    )}

                </form>
            </div>
        </>
    );
}

export default UploadFile;
