import React from 'react';
import '../../styles/page_style/about.scss';
import HeroDashboard from './uitils/HeroDashboard';
import '../../styles/page_style/dashboard.scss';
import ContentDashboard from './uitils/ContentDashboard';

const DashboardPage: React.FC = () => {
  return (
    <div className="dashboard-page">
      <HeroDashboard />
      <ContentDashboard />
    </div>
  );
};

export default DashboardPage;
