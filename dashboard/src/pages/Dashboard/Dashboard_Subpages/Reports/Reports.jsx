import { useState } from "react";
import './resports.css'
const Reports = () => {
    // State to track the active tab
    const [activeTab, setActiveTab] = useState("monthly");

    return (
        <div className="reports-container">
            {/* Tabs Navigation */}
            <div className="tabs">
                <button
                    className={activeTab === "monthly" ? "active" : ""}
                    onClick={() => setActiveTab("monthly")}
                >
                    Monthly Reports
                </button>
                <button
                    className={activeTab === "yearly" ? "active" : ""}
                    onClick={() => setActiveTab("yearly")}
                >
                    Yearly Reports
                </button>
                <button
                    className={activeTab === "custom" ? "active" : ""}
                    onClick={() => setActiveTab("custom")}
                >
                    Custom Reports
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === "monthly" && <MonthlyReports />}
                {activeTab === "yearly" && <YearlyReports />}
                {activeTab === "custom" && <CustomReports />}
            </div>
        </div>
    );
};

// Components for each tab content
const MonthlyReports = () => (
    <div>
        <h2>Monthly Reports</h2>
        <p>View reports for each month...</p>
    </div>
);

const YearlyReports = () => (
    <div>
        <h2>Yearly Reports</h2>
        <p>Analyze data across years...</p>
    </div>
);

const CustomReports = () => (
    <div>
        <h2>Custom Reports</h2>
        <p>Generate reports with custom filters...</p>
    </div>
);

export default Reports;
