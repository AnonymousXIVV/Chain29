import React, { useState, useEffect, useContext } from 'react';
import { DataContext } from '../../App';

const Dashboard = () => {
  const { leads, transactionData, activityLog } = useContext(DataContext);

  const [totalLeads, setTotalLeads] = useState(0);
  const [activeSessions, setActiveSessions] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [pendingKyc, setPendingKyc] = useState(0);
  const [recentActivity, setRecentActivity] = useState([]);
  const [onlineLeads, setOnlineLeads] = useState([]);

  useEffect(() => {
    setTotalLeads(leads.length);
    setTotalTransactions(transactionData.length);
    const onlineLeadCount = leads.filter(lead => lead.isOnline).length;
    setActiveSessions(onlineLeadCount);
    const pendingKyc = leads.filter(lead => lead.kycStatus === 'Pending').length;
    setPendingKyc(pendingKyc);
    setRecentActivity(activityLog.slice(0, 10));
    setOnlineLeads(leads.filter(lead => lead.isOnline));
  }, [leads, transactionData, activityLog]);

  const getIcon = (type) => {
    switch (type) {
      case 'login': return 'fa-sign-in-alt';
      case 'failed-login': return 'fa-exclamation-triangle';
      case 'password-change': return 'fa-key';
      default: return '';
    }
  }

  return (
    <div id="analytics-section" className="aax-admin-section">
      <h2>📊 Analytics Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 aax-mb-6">
        <div className="aax-dashboard-card">
          <div className="text-sm text-text-secondary">Total Leads</div>
          <div className="text-3xl font-bold" id="analytics-total-users">{totalLeads}</div>
        </div>
        <div className="aax-dashboard-card">
          <div className="text-sm text-text-secondary">Leads Online</div>
          <div className="text-3xl font-bold" id="analytics-active-sessions">{activeSessions}</div>
        </div>
        <div className="aax-dashboard-card">
          <div className="text-sm text-text-secondary">Total Transactions</div>
          <div className="text-3xl font-bold" id="analytics-total-transactions">{totalTransactions}</div>
        </div>
        <div className="aax-dashboard-card">
          <div className="text-sm text-text-secondary">Pending KYC</div>
          <div className="text-3xl font-bold" id="analytics-pending-kyc">{pendingKyc}</div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 aax-dashboard-card">
          <h3>📋 Recent Activity</h3>
          <div className="aax-activity-feed" id="activity-feed-container">
            {recentActivity.map((item, index) => {
              const lead = leads.find(itemLead => itemLead.id === item.userId);
              return (
                <div className="aax-activity-item" key={index}>
                  <div className={`aax-activity-icon ${item.type}`}><i className={`fas ${getIcon(item.type)}`}></i></div>
                  <div className="aax-activity-details">
                    <p className="aax-activity-message"><b>{lead ? lead.name : 'Unknown'}</b> {item.details}</p>
                    <p className="aax-activity-timestamp">{item.timestamp.toLocaleTimeString()}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="aax-dashboard-card">
          <h3>👥 Online Leads</h3>
          <div className="aax-activity-feed" id="online-clients-container">
            {onlineLeads.map((lead, index) => (
              <div className="aax-activity-item" key={index}>
                <div className="aax-activity-icon aax-login" style={{ position: 'relative' }}>
                  <img src={`https://placehold.co/40x40/1e1e26/f0f0f5?text=${lead.name.charAt(0)}`} className="rounded-full w-8 h-8" alt="" />
                  <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '12px', height: '12px', background: 'var(--accent-green)', borderRadius: '50%', border: '2px solid var(--card-color)' }}></div>
                </div>
                <div className="aax-activity-details">
                  <p className="aax-activity-message font-semibold">{lead.name}</p>
                  <p className="aax-activity-timestamp">{lead.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
