import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // Import Quill styles
import "./Tab3.css"; // Import the CSS file

const Tab3 = () => {
  const [editorContent, setEditorContent] = useState("");
  const [numberInput, setNumberInput] = useState("");

  const handleEditorChange = (content) => {
    setEditorContent(content);
  };

  const handleNumberChange = (e) => {
    setNumberInput(e.target.value);
  };

  return (
    <div className="tab3-container">
      {/* Title Section */}
      <h2>Text Editor</h2>

      {/* Text Editor Section */}
      <div className="editor-container">
        <ReactQuill
          value={editorContent}
          onChange={handleEditorChange}
          modules={{
            toolbar: [
              ["bold", "italic", "underline", "strike"],
              [{ script: "sub" }, { script: "super" }],
              [{ header: 1 }, { header: 2 }, { font: [] }],
              [{ list: "ordered" }, { list: "bullet" }],
              ["blockquote", "code-block"],
              [{ align: [] }],
              [{ color: [] }, { background: [] }],
              ["link", "image"],
              ["clean"],
            ],
          }}
          formats={[
            "bold",
            "italic",
            "underline",
            "strike",
            "script",
            "header",
            "font",
            "list",
            "bullet",
            "blockquote",
            "code-block",
            "align",
            "color",
            "background",
            "link",
            "image",
          ]}
          theme="snow"
        />
      </div>

      {/* Number Input Section */}
      <div className="number-container">
        <label className="number-label">Enter a Number</label>
        <input
          type="number"
          value={numberInput}
          onChange={handleNumberChange}
          placeholder="Enter a number"
        />
      </div>
    </div>
  );
};

export default Tab3;
