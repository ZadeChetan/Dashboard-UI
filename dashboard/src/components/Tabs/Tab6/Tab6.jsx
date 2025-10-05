import React, { useState } from 'react';
import './Tab6.css';
import { FaEdit, FaChevronDown, FaChevronUp } from 'react-icons/fa'; // Importing edit and arrow icons

const Tab6 = () => {
    const [expandedIndices, setExpandedIndices] = useState([]);
    
    const toggleCard = (index) => {
        setExpandedIndices(prev => 
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        );
    };

    return (
        <div className="tab6-container">
            <div className="column left">
                <div className="part">
                    <div className={`box ${expandedIndices.includes(0) ? 'expanded' : 'collapsed'}`} onClick={() => toggleCard(0)}>
                        <div className="header">
                            <span>Personal Details</span>
                            {expandedIndices.includes(0) ? <FaChevronUp /> : <FaChevronDown />}
                            <FaEdit style={{ marginLeft: '8px', cursor: 'pointer' }} /> {/* Edit icon */}
                        </div>
                        {expandedIndices.includes(0) && (
                            <div className="details">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td>Employee Name</td>
                                            <td>Chetan Zade</td>
                                        </tr>
                                        <tr>
                                            <td>Position</td>
                                            <td>Trainee Software Engineer</td>
                                        </tr>
                                        <tr>
                                            <td>Organization Name</td>
                                            <td>Sciqus Infotech, Baner, Pune</td>
                                        </tr>
                                        <tr>
                                            <td>Email ID</td>
                                            <td>chetanrameshwarzade@gmail.com</td>
                                        </tr>
                                        <tr>
                                            <td>Phone Number</td>
                                            <td>+91 7066797632</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    <div className={`box ${expandedIndices.includes(1) ? 'expanded' : 'collapsed'}`} onClick={() => toggleCard(1)}>
                        <div className="header">
                            <span>Sciqus Info</span>
                            {expandedIndices.includes(1) ? <FaChevronUp /> : <FaChevronDown />}
                            <FaEdit style={{ marginLeft: '8px', cursor: 'pointer' }} /> {/* Edit icon */}
                        </div>
                        {expandedIndices.includes(1) && (
                            <div className="details">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td>Description</td>
                                            <td>Sciqus is an AI-powered discussion platform that enhances online conversations with intelligent moderation and engagement tools.</td>
                                        </tr>
                                        <tr>
                                            <td>Features</td>
                                            <td>Helps manage user comments, filter spam, and improve interactions.</td>
                                        </tr>
                                        <tr>
                                            <td>Integration</td>
                                            <td>Integrates seamlessly with blogs, news sites, and forums.</td>
                                        </tr>
                                        <tr>
                                            <td>Analytics</td>
                                            <td>Provides analytics and insights to track user engagement.</td>
                                        </tr>
                                        <tr>
                                            <td>Support</td>
                                            <td>Supports multimedia comments and social media integration for a better discussion experience.</td>
                                        </tr>
                                        <tr>
                                            <td>User Feedback</td>
                                            <td>Regular feedback is collected to improve the platform.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
                <div className="part">
                    <div className={`box ${expandedIndices.includes(2) ? 'expanded' : 'collapsed'}`} onClick={() => toggleCard(2)}>
                        <div className="header">
                            <span>Company Commercials</span>
                            {expandedIndices.includes(2) ? <FaChevronUp /> : <FaChevronDown />}
                            <FaEdit style={{ marginLeft: '8px', cursor: 'pointer' }} /> {/* Edit icon */}
                        </div>
                        {expandedIndices.includes(2) && (
                            <div className="details">
                             
                             <table>
                            <thead>
                                <tr>
                                    <th>Description</th>
                                    <th>Price</th>
                                    <th>Discount</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: 20 }).map((_, index) => (
                                    <tr key={index}>
                                        <td>Product {index + 1}</td>
                                        <td>${(index + 1) * 10}</td>
                                        <td>${(index + 1)}</td>
                                        <td>{(index % 5) + 1}</td>
                                        <td>${(index + 1) * 10 * ((index % 5) + 1) - (index + 1)}</td>
                                    </tr>
                                ))}
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'right' }}>Taxes 1 (10%)</td>
                                    <td>$149.50</td>
                                </tr>
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'right' }}>Taxes 2 (5%)</td>
                                    <td>$74.75</td>
                                </tr>
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'right', fontWeight: 'bold' }}>Grand Total</td>
                                    <td style={{ fontWeight: 'bold' }}>$1699.25</td>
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
                    <div className={`box ${expandedIndices.includes(3) ? 'expanded' : 'collapsed'}`} onClick={() => toggleCard(3)}>
                        <div className="header">
                            <span>Notes</span>
                            {expandedIndices.includes(3) ? <FaChevronUp /> : <FaChevronDown />}
                            <FaEdit style={{ marginLeft: '8px', cursor: 'pointer' }} /> {/* Edit icon */}
                        </div>
                        {expandedIndices.includes(3) && (
                            <div className="details">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td>Note 1</td>
                                            <td>Important meeting on Friday.</td>
                                        </tr>
                                        <tr>
                                            <td>Note 2</td>
                                            <td>Submit the report by Monday.</td>
                                        </tr>
                                        <tr>
                                            <td>Note 3</td>
                                            <td>Prepare for the client presentation.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
                <div className="part">
                    <div className={`box ${expandedIndices.includes(4) ? 'expanded' : 'collapsed'}`} onClick={() => toggleCard(4)}>
                        <div className="header">
                            <span>Contact List</span>
                            {expandedIndices.includes(4) ? <FaChevronUp /> : <FaChevronDown />}
                            <FaEdit style={{ marginLeft: '8px', cursor: 'pointer' }} /> {/* Edit icon */}
                        </div>
                        {expandedIndices.includes(4) && (
                            <div className="details">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>John Doe</td>
                                            <td>johndoe@example.com</td>
                                        </tr>
                                        <tr>
                                            <td>Jane Smith</td>
                                            <td>janesmith@example.com</td>
                                        </tr>
                                        <tr>
                                            <td>Alice Johnson</td>
                                            <td>alicejohnson@example.com</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    <div className={`box ${expandedIndices.includes(5) ? 'expanded' : 'collapsed'}`} onClick={() => toggleCard(5)}>
                        <div className="header">
                            <span>Key Features</span>
                            {expandedIndices.includes(5) ? <FaChevronUp /> : <FaChevronDown />}
                            <FaEdit style={{ marginLeft: '8px', cursor: 'pointer' }} /> {/* Edit icon */}
                        </div>
                        {expandedIndices.includes(5) && (
                            <div className="details">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td>Feature 1</td>
                                            <td>User-friendly Interface</td>
                                        </tr>
                                        <tr>
                                            <td>Feature 2</td>
                                            <td>Customizable Themes</td>
                                        </tr>
                                        <tr>
                                            <td>Feature 3</td>
                                            <td>Real-time Notifications</td>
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
