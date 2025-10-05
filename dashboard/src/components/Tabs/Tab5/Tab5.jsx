import React, { useState } from "react";
import Modal from "react-modal";
import { FaFileUpload } from "react-icons/fa"; // Importing an icon for the button
import "./Tab5.css";

Modal.setAppElement("#root");

const Tab5 = () => {
    const [multiFiles, setMultiFiles] = useState([]);
    const [singleFile, setSingleFile] = useState(null);
    const [previewFile, setPreviewFile] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Handle Multi-Document Selection
const handleMultiFileChange = (event) => {
    const files = Array.from(event.target.files);
    setMultiFiles((prevFiles) => {
        const uniqueFiles = files.filter(file => !prevFiles.some(prevFile => prevFile.name === file.name));
        return [...prevFiles, ...uniqueFiles];
    });

    };

    // Handle Single-Document Selection
    const handleSingleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSingleFile(file);
        }
    };

    // Open document preview in modal
    const openPreview = (file) => {
        setPreviewFile(file);
        setIsModalOpen(true);
    };

    // Remove selected file
    const removeFile = (fileToRemove) => {
        setMultiFiles(multiFiles.filter(file => file !== fileToRemove));
    };

    return (
        <div className="tab5-container">
            <h2>Multi & Single Document Selection</h2>



            {/* Multi-Document Selection */}
            <div className="document-section">
                <h3>Multiple Document Uploader</h3>
                <label className="browse-button">
                    <FaFileUpload /> Browse/ Drag Files
                    <input type="file" multiple accept=".pdf,.doc,.docx,.txt" onChange={handleMultiFileChange} className="file-input" />
                </label>
                
                {multiFiles.length > 0 && (
                    <div className="multi-doc-list">
                        <h4>Selected Documents:</h4>
                        <ul>
                            {multiFiles.map((file, index) => (
                                <li key={index}>
                                    {file.name}
                                    <button onClick={() => openPreview(file)}>View</button>
                                    <button onClick={() => removeFile(file)}>Remove</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* Modal for Document Preview */}
            <Modal isOpen={isModalOpen} onRequestClose={() => setIsModalOpen(false)} className="modal">
                <h3>Document Preview</h3>
                {previewFile && (
                    <div>
                        <p>{previewFile.name}</p>
                        <iframe
                            src={URL.createObjectURL(previewFile)}
                            title="Document Preview"
                            className="doc-preview"
                        ></iframe>
                    </div>
                )}
                <button className="close-btn" onClick={() => setIsModalOpen(false)}>Close</button>
            </Modal>
        </div>
    );
};

export default Tab5;
