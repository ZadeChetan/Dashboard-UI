import { useState } from "react";
import { AnalyticsData } from "../../../../utils/AnalyticsData";
import "./anlytics.css"

const Analytics = () => {
    const [activeTab, setActiveTab] = useState("traffic");

    return (
        <div className="analytics-container">
            {/* Tabs Navigation */}
            <div className="tabs">
                <button
                    className={activeTab === "traffic" ? "active" : ""}
                    onClick={() => setActiveTab("traffic")}
                >
                    Traffic
                </button>
                <button
                    className={activeTab === "performance" ? "active" : ""}
                    onClick={() => setActiveTab("performance")}
                >
                    Performance
                </button>
                <button
                    className={activeTab === "trends" ? "active" : ""}
                    onClick={() => setActiveTab("trends")}
                >
                    Trends
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === "traffic" && <Traffic />}
                {activeTab === "performance" && <Performance />}
                {activeTab === "trends" && <Trends />}
            </div>
        </div>
    );
};

// Components for each tab content
const Traffic = () => (
    <div>
        <h2>Traffic Analysis</h2>
        <table className="analytics-table">
            <thead>
                <tr>
                    <th>Source</th>
                    <th>Visitors</th>
                    <th>Bounce Rate</th>
                    <th>Avg. Session Duration</th>
                </tr>
            </thead>
            <tbody>
                {AnalyticsData.traffic.map((item, index) => (
                    <tr key={index}>
                        <td>{item.source}</td>
                        <td>{item.visitors}</td>
                        <td>{item.bounceRate}</td>
                        <td>{item.avgSessionDuration}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Performance = () => (
    <div>
        <h2>Performance Metrics</h2>
        <table className="analytics-table">
            <thead>
                <tr>
                    <th>Metric</th>
                    <th>Value</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {AnalyticsData.performance.map((item, index) => (
                    <tr key={index}>
                        <td>{item.metric}</td>
                        <td>{item.value}</td>
                        <td>{item.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Trends = () => (
    <div>
        <h2>Market Trends</h2>
        <table className="analytics-table">
            <thead>
                <tr>
                    <th>Trend</th>
                    <th>Percentage Increase</th>
                    <th>Observation</th>
                </tr>
            </thead>
            <tbody>
                {AnalyticsData.trends.map((item, index) => (
                    <tr key={index}>
                        <td>{item.trend}</td>
                        <td>{item.percentageIncrease}</td>
                        <td>{item.observation}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default Analytics;
