import "./AdminPanel.css";

import AdminCard from "../../components/adminCardAdminUsers/AdminCard.jsx";
import AdminNavigationLeft from "../../components/adminNavigationLeft/AdminNavigationLeft.jsx";
import ChartOfUsers from "../../components/chartOfUsers/ChartOfUsers.jsx";
import ChartOfOffers from "../../components/chartOfOffers/ChartOfOffers.jsx";

function AdminPanel() {
  return (
    <div id="admin-panel-page-container">
      <div id="admin-panel-navigation-left-container">
        <AdminNavigationLeft />
      </div>
      <div id="admin-panel-content-container">
        <div id="charts-container">
          <div id="admin-chart-users-container">
            <ChartOfUsers />
          </div>
          <div id="admin-chart-offers-container">
            <ChartOfOffers />
          </div>
        </div>
        <div id="admin-card-container">
          <AdminCard />
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
