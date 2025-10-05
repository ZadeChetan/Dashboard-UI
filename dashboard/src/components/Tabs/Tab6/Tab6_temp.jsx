import React, { useState } from 'react';
import './Tab6.css';
import Table from '../../pages/grid/table/Table'; // Importing the Table component

import { FaChevronDown, FaChevronUp } from 'react-icons/fa'; // Importing arrow icons

const Tab6 = () => {
    const [expandedIndices, setExpandedIndices] = useState([]);

    const toggleCard = (index) => {
        setExpandedIndices(expandedIndices.includes(index) ? expandedIndices.filter(i => i !== index) : [...expandedIndices, index]);
    };

    return (
        <div className="tab6-container" style={{ backgroundColor: '#FFFFFF', padding: '20px', border: '1px solid #ccc' }}>
            <div className="column left">
                <div className="part">
                    <div
                        className={`box ${expandedIndices.includes(0) ? 'expanded' : 'collapsed'}`} style={{ border: '2px solid #ccc' }}
                        onClick={() => toggleCard(0)}
                    >
                        <div className="header">
                            <span style={{ color: 'black' }}>Personal Details</span>
                            {expandedIndices.includes(0) ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expandedIndices.includes(0) && (
                            <div className="details" style={{ marginTop: '10px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#FFFFFF' }}>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Employee Name</td>
                                            <td className="tab6-white-text" style={{ border: '1px solid #ccc', padding: '10px' }}>Chetan Zade</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Position</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Trainee Software Engineer</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Organization Name</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Sciqus Infotech, Baner, Pune</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Email ID</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>chetanrameshwarzade@gmail.com</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Phone Number</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>+91 7066797632</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    <div
                        className={`box ${expandedIndices.includes(1) ? 'expanded' : 'collapsed'}`} style={{ border: '2px solid #ccc' }}
                        onClick={() => toggleCard(1)}
                    >
                        <div className="header">
                            <span style={{ color: 'black' }}>Sciqus Info</span>
                            {expandedIndices.includes(1) ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expandedIndices.includes(1) && (
                            <div className="details" style={{ marginTop: '10px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#FFFFFF' }}>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Description</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Sciqus is an AI-powered discussion platform that enhances online conversations with intelligent moderation and engagement tools.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Features</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Helps manage user comments, filter spam, and improve interactions.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Integration</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Integrates seamlessly with blogs, news sites, and forums.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Analytics</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Provides analytics and insights to track user engagement.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Support</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Supports multimedia comments and social media integration for a better discussion experience.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>User Feedback</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Regular feedback is collected to improve the platform.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
                <div className="part">
                    <div
                        className={`box ${expandedIndices.includes(2) ? 'expanded' : 'collapsed'}`} style={{ border: '2px solid #ccc' }}
                        onClick={() => toggleCard(2)}
                    >
                        <div className="header">
                            <span style={{ color: 'black' }}>Company Commercials</span>
                            {expandedIndices.includes(2) ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expandedIndices.includes(2) && (
                            <div className="details" style={{ marginTop: '10px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#FFFFFF' }}>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Revenue</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>$1,000,000</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Expenses</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>$500,000</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Profit</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>$500,000</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Growth Rate</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>15% Year-over-Year</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="column right">
                <div className="part">
                    <div
                        className={`box ${expandedIndices.includes(3) ? 'expanded' : 'collapsed'}`} style={{ border: '2px solid #ccc' }}
                        onClick={() => toggleCard(3)}
                    >
                        <div className="header">
                            <span style={{ color: 'black' }}>Notes</span>
                            {expandedIndices.includes(3) ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expandedIndices.includes(3) && (
                            <div className="details" style={{ marginTop: '10px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#FFFFFF' }}>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Note 1</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Important meeting on Friday.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Note 2</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Submit the report by Monday.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Note 3</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Prepare for the client presentation.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
                <div className="part">
                    <div
                        className={`box ${expandedIndices.includes(4) ? 'expanded' : 'collapsed'}`} style={{ border: '2px solid #ccc' }}
                        onClick={() => toggleCard(4)}
                    >
                        <div className="header">
                            <span style={{ color: 'black' }}>Contact List</span>
                            {expandedIndices.includes(4) ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expandedIndices.includes(4) && (
                            <div className="details" style={{ marginTop: '10px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#FFFFFF' }}>
                                    <thead>
                                        <tr>
                                            <th style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Name</th>
                                            <th style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Email</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>John Doe</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>johndoe@example.com</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Jane Smith</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>janesmith@example.com</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Alice Johnson</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>alicejohnson@example.com</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    <div
                        className={`box ${expandedIndices.includes(5) ? 'expanded' : 'collapsed'}`} style={{ border: '2px solid #ccc' }}
                        onClick={() => toggleCard(5)}
                    >
                        <div className="header">
                            <span style={{ color: 'black' }}>Key Features</span>
                            {expandedIndices.includes(5) ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expandedIndices.includes(5) && (
                            <div className="details" style={{ marginTop: '10px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#FFFFFF' }}>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Feature 1</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>User-friendly Interface</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Feature 2</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Customizable Themes</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Feature 3</td>
                                            <td style={{ border: '1px solid #ccc', padding: '10px', color: 'black' }}>Real-time Notifications</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tab6;
</final_file_content>

Please note: Before moving, please review the updated content of the file inside final_file_content, as it is now the current state of the file (including any auto-formatting done by the system), to see if there are any issues/problems or redundant code. If you need to make further changes to this file, use <replace_in_file> to propose SEARCH/REPLACE operations to update the file.

### Next Steps
Once you confirm that the content is correct, I will replace the original `Tab6.jsx` with this new file.
