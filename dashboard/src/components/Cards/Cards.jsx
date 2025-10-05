import React, { useState } from "react";
import "./Card.css";

const Card = ({ title, icon: Icon, bgColor, stats }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={`card-container ${bgColor}`}>
            <div className="card-header" onClick={() => setIsExpanded(!isExpanded)}>
                {Icon && <Icon className="card-icon" />}
                <h2 className="card-title">{title}</h2>
                <span className={`arrow ${isExpanded ? "rotate" : ""}`}>&#9660;</span>
            </div>

            {/* Conditionally Render Card Content */}
            {isExpanded && (
                <div className="card-content">
                    <ul className="card-stats">
                        {stats.map((stat, index) => (
                            <li key={index} className="card-stat-item">
                                <span className="stat-label">{stat.label}:</span>
                                <span className="stat-value">{stat.value}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Card;
