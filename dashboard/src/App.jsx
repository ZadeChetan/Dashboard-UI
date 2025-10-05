import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home'; // Import the Home component
import Tab3 from './components/Tabs/Tab3'; // Import the new Tab3 component
import Tab2 from './components/Tabs/Tab2'; // Import the new Tab2 component
import Tab4 from './components/Tabs/Tab4'; // Import the new Tab4 component
import Tab5Component from './components/Tabs/Tab5/Tab5'; // Import the new Tab5 component
import { useState } from 'react';
import Tab6 from './components/Tabs/Tab6/Tab6'; // Correct path to Tab6 component
import SecondTopNavbar from './components/BottomNavbar/SecondTopNavbar';
import TopNavbar from './components/TopNavbar/TopNavbar';
import VerticalNavbar from './components/VerticalNavbar/VerticalNavbar';
import DashboardLayout from './pages/Dashboard/DashboardLayout';
import InfoNavbar from './components/InfoNavbar/InfoNavbar';
import TabNavbar from './components/TabNavbar/TabNavbar';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Sidebar is closed by default

  return (
    <Router>
      <div className={`app-container ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <VerticalNavbar setIsSidebarOpen={setIsSidebarOpen} isSidebarOpen={isSidebarOpen} />
        <div className={`main-content ${isSidebarOpen ? '' : 'shrink'}`}>
          <TopNavbar />
          <SecondTopNavbar />
          <InfoNavbar />
          <TabNavbar />
          <div className="content">
            <Routes>
              <Route path="/home" element={<Home />} /> {/* Add route for Home */}
              <Route path="/" element={<DashboardLayout />} /> {/* Default route */}
              <Route path="/tab3" element={<Tab3 />} /> {/* Route for Tab 3 */}
              <Route path="/tab2" element={<Tab2 />} /> {/* Route for Tab 2 */}
              <Route path="/tab4" element={<Tab4 />} /> {/* Route for Tab 4 */}
              <Route path="/tab5" element={<Tab5Component />} /> {/* Route for Tab 5 */}
              <Route path="/tab6" element={<Tab6 />} /> {/* Add route for Tab 6 */}
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
