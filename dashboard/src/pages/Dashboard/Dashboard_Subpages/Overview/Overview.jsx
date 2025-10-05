import { useState, useEffect } from "react";
import { CardData } from "../../../../utils/CardData";
import "./overview.css";
import CollapsibleCard from "../../../../components/CollapseCard/CollapseCard";

const Overview = () => {
    const [activeTab, setActiveTab] = useState("summary");
    const [data, setData] = useState([]);

    useEffect(() => {
        const filteredData = CardData.filter(item => item.type === activeTab);
        setData(filteredData);
    }, [activeTab]);

    return (
        <div className="overview-container">
            {/* Tabs Navigation */}
            <div className="tabs">
                <button className={activeTab === "summary" ? "active" : ""} onClick={() => setActiveTab("summary")}>
                    Summary
                </button>
                <button className={activeTab === "statistics" ? "active" : ""} onClick={() => setActiveTab("statistics")}>
                    Statistics
                </button>
                <button className={activeTab === "activity" ? "active" : ""} onClick={() => setActiveTab("activity")}>
                    Recent Activity
                </button>
            </div>

            {/* Cards */}
            <div className="cards-container">
                {data.map(item => (
                    <BigCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

// Big Card Component
const BigCard = ({ item }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <CollapsibleCard
            className="card-body"
            title={item.title}
            isExpanded={isExpanded}
            toggleExpand={() => setIsExpanded(!isExpanded)} // Each card toggles its own state
        >
            {item.value && <p className="value">{item.value}</p>}
            {item.description && <p>{item.description}</p>}
            {item.trend && <p className="trend">{item.trend}</p>}
            {item.user && <p>👤 {item.user}</p>}
            {item.orderId && <p>📦 Order ID: {item.orderId}</p>}
            {item.amount && <p>💰 Amount: {item.amount}</p>}
            {item.device && <p>🖥 Device: {item.device}</p>}
            {item.location && <p>📍 Location: {item.location}</p>}
            {item.priority && <p>⚠️ Priority: {item.priority}</p>}
            {item.timestamp && <p>⏳ {new Date(item.timestamp).toLocaleString()}</p>}
        </CollapsibleCard>
    );
};

export default Overview;
