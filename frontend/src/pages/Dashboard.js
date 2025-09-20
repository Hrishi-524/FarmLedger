import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Package, Users, Shield, Eye, Calendar } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBlocks: 0,
    totalProduce: 0,
    pendingTransactions: 0,
    difficulty: 0
  });
  const [produce, setProduce] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsResponse, produceResponse] = await Promise.all([
        axios.get('/api/stats'),
        axios.get('/api/produce')
      ]);
      
      if (statsResponse.data.success) {
        setStats(statsResponse.data.data);
      }
      
      if (produceResponse.data.success) {
        setProduce(produceResponse.data.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStageDistribution = () => {
    const stages = {};
    produce.forEach(item => {
      stages[item.currentStage] = (stages[item.currentStage] || 0) + 1;
    });
    
    return Object.entries(stages).map(([stage, count]) => ({
      stage: stage.charAt(0).toUpperCase() + stage.slice(1),
      count,
      percentage: ((count / produce.length) * 100).toFixed(1)
    }));
  };

  const getRecentActivity = () => {
    return produce
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5)
      .map(item => ({
        ...item,
        timeAgo: getTimeAgo(item.timestamp)
      }));
  };

  const getTimeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  };

  const stageColors = {
    'Harvested': '#48bb78',
    'Processing': '#4299e1',
    'Distributed': '#ed8936',
    'Retail': '#805ad5',
    'Sold': '#38b2ac'
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  const stageDistribution = getStageDistribution();
  const recentActivity = getRecentActivity();

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header" style={{ marginBottom: '2rem' }}>
        <TrendingUp size={32} style={{ color: '#48bb78' }} />
        <h1 className="card-title" style={{ fontSize: '2rem' }}>Dashboard Overview</h1>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <motion.div 
          className="stat-card"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Package size={32} style={{ marginBottom: '1rem' }} />
          <div className="stat-value">{stats.totalProduce}</div>
          <div className="stat-label">Total Products</div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Shield size={32} style={{ marginBottom: '1rem' }} />
          <div className="stat-value">{stats.totalBlocks}</div>
          <div className="stat-label">Blockchain Blocks</div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Users size={32} style={{ marginBottom: '1rem' }} />
          <div className="stat-value">{new Set(produce.map(p => p.farmer)).size}</div>
          <div className="stat-label">Active Farmers</div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <TrendingUp size={32} style={{ marginBottom: '1rem' }} />
          <div className="stat-value">{stats.pendingTransactions}</div>
          <div className="stat-label">Pending Transactions</div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {/* Stage Distribution Chart */}
        <motion.div 
          className="card"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="card-header">
            <BarChart size={24} style={{ color: '#48bb78' }} />
            <h3 className="card-title">Supply Chain Stage Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stageDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#48bb78" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Stage Distribution Pie Chart */}
        <motion.div 
          className="card"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="card-header">
            <Eye size={24} style={{ color: '#48bb78' }} />
            <h3 className="card-title">Stage Breakdown</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stageDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="count"
                label={({ stage, percentage }) => `${stage}: ${percentage}%`}
              >
                {stageDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={stageColors[entry.stage] || '#48bb78'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div 
        className="card mt-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="card-header">
          <Calendar size={24} style={{ color: '#48bb78' }} />
          <h3 className="card-title">Recent Activity</h3>
        </div>
        
        {recentActivity.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Farmer</th>
                  <th>Current Stage</th>
                  <th>Location</th>
                  <th>Registered</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((item, index) => (
                  <motion.tr 
                    key={item.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <td>
                      <div>
                        <div style={{ fontWeight: '600', color: '#2d3748' }}>{item.name}</div>
                        <div style={{ fontSize: '0.875rem', color: '#718096' }}>{item.variety}</div>
                      </div>
                    </td>
                    <td style={{ color: '#4a5568' }}>{item.farmer}</td>
                    <td>
                      <span className={`status-badge status-${item.currentStage.toLowerCase()}`}>
                        {item.currentStage}
                      </span>
                    </td>
                    <td style={{ color: '#4a5568' }}>{item.farmLocation}</td>
                    <td style={{ color: '#718096', fontSize: '0.875rem' }}>{item.timeAgo}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#718096' }}>
            <Package size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
            <p>No recent activity found. Register some produce to get started!</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;