import React from "react";
import "./collapsecard.css";

const CollapsibleCard = ({ title, children, isExpanded, toggleExpand }) => {
    console.log(isExpanded);

    return (
        <div className="collapsible-card">
            <div className="card-header" onClick={toggleExpand}>
                <h2>{title}</h2>
                <span className={`arrow ${isExpanded ? "rotate" : ""}`}>&#9660;</span>
            </div>

            {isExpanded && <div className="card-content">{children}</div>}
        </div>
    );
};

export default CollapsibleCard;
