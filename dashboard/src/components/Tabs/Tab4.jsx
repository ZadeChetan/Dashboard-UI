import React, { useState, useRef } from 'react';
import { Cropper } from 'react-advanced-cropper';
import 'react-advanced-cropper/dist/style.css';
import './Tab4.css'; // Updated CSS

const Tab4 = () => {
    const [images, setImages] = useState([]);

    const [selectedImage, setSelectedImage] = useState(null);

    const [croppedImages, setCroppedImages] = useState({});

    const [showCropper, setShowCropper] = useState(false);
    const cropperRef = useRef(null);


    // Handle Image Selection
    const handleImageUpload = (event) => {

        if (event.target.files) {
            const files = Array.from(event.target.files).map(file => URL.createObjectURL(file));
            setImages(prevImages => [...prevImages, ...files]);
        }
    };

    // Open Cropper for Selected Image
    const openCropper = (image) => {

        setSelectedImage(image);
        setShowCropper(true);
    };

    // Handle Cropping
    const handleCrop = () => {
        if (cropperRef.current) {
            const canvas = cropperRef.current.getCanvas();
            if (canvas && selectedImage) {
                const croppedDataUrl = canvas.toDataURL('image/png');
                setCroppedImages(prev => ({ ...prev, [selectedImage]: croppedDataUrl }));
                setShowCropper(false);
            }
        }
    };

    // Clean up image URLs to prevent memory leaks
    const removeImage = (imageUrl) => {

        setImages(prevImages => prevImages.filter(img => img !== imageUrl));
        setCroppedImages(prev => {
            const updated = { ...prev };
            delete updated[imageUrl];
            return updated;
        });
        URL.revokeObjectURL(imageUrl);
        if (selectedImage === imageUrl) {
            setSelectedImage(null);
            setShowCropper(false);
        }
    };

    return (
        <div className="container">
            <h1 className="title">Multi Image Cropper</h1>

            {/* Image Upload */}
            <div className="upload-area" onDragOver={(e) => e.preventDefault()} onDrop={handleImageUpload} onClick={() => document.querySelector('.upload-input').click()}>

                <p>
                    <i className="upload-icon" style={{ color: 'red', fontSize: '24px' }}>🖇️</i> {/* Modern icon for better UI */}


                    Drag and drop images here or click to browse
                </p>




                <input type="file" multiple accept="image/*" className="upload-input" onChange={handleImageUpload} />
            </div>


            {/* Thumbnails */}
            <div className="image-selection">
                {images.map((image, index) => (
                    <div key={index} className="thumbnail-wrapper">
                        <img
                            src={croppedImages[image] || image}
                            alt={`Selected ${index}`}
                            className="thumbnail"
                            onClick={() => openCropper(image)}
                        />
                        <button className="remove-button" onClick={() => removeImage(image)}>×</button>
                    </div>
                ))}
            </div>

            {/* Cropper Popup - Shows Cropped Image Instead of Original */}
            {showCropper && selectedImage && (
                <div className="cropper-overlay">
                    {croppedImages[selectedImage] ? (
                        <img src={croppedImages[selectedImage]} alt="Cropped Preview" className="cropped-popup" />
                    ) : (
                        <Cropper ref={cropperRef} src={selectedImage} className="cropper" />
                    )}
                    <div className="crop-buttons">
                        {!croppedImages[selectedImage] && <button className="crop-button" onClick={handleCrop}>Crop & Save</button>}
                        <button className="exit-button" onClick={() => setShowCropper(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tab4;
