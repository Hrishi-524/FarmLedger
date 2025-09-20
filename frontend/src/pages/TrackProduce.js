import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Package, MapPin, Calendar, User, Tag, DollarSign, Shield, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';

const TrackProduce = () => {
  const { id } = useParams();
  const [searchId, setSearchId] = useState(id || '');
  const [produce, setProduce] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [updateData, setUpdateData] = useState({
    stage: '',
    actor: '',
    location: '',
    details: ''
  });
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(null);

  useEffect(() => {
    if (id) {
      handleSearch(id);
    }
  }, [id]);

  const handleSearch = async (produceId = searchId) => {
    if (!produceId.trim()) return;
    
    setLoading(true);
    setError(null);
    setProduce(null);

    try {
      const response = await axios.get(`/api/produce/${produceId.trim()}`);
      if (response.data.success) {
        setProduce(response.data.data);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Produce not found');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStage = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setUpdateSuccess(null);

    try {
      const response = await axios.put(`/api/produce/${produce.id}/stage`, updateData);
      if (response.data.success) {
        setProduce(response.data.data);
        setUpdateSuccess('Stage updated successfully');
        setShowUpdateForm(false);
        setUpdateData({
          stage: '',
          actor: '',
          location: '',
          details: ''
        });
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update stage');
    } finally {
      setUpdateLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const getStageColor = (stage) => {
    const colors = {
      harvested: '#48bb78',
      processing: '#4299e1',
      distributed: '#ed8936',
      retail: '#805ad5',
      sold: '#38b2ac'
    };
    return colors[stage.toLowerCase()] || '#718096';
  };

  const stages = [
    'harvested',
    'processing',
    'distributed', 
    'retail',
    'sold'
  ];

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header" style={{ marginBottom: '2rem' }}>
        <Search size={32} style={{ color: '#48bb78' }} />
        <h1 className="card-title" style={{ fontSize: '2rem' }}>Track Agricultural Produce</h1>
      </div>

      {/* Search Section */}
      <motion.div 
        className="card mb-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
            <label className="form-label" htmlFor="searchId">Enter Produce ID</label>
            <input
              type="text"
              id="searchId"
              className="form-input"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter the unique produce ID to track"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button 
            onClick={() => handleSearch()}
            className="btn btn-primary"
            disabled={loading || !searchId.trim()}
          >
            {loading ? (
              <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
            ) : (
              <Search size={18} />
            )}
            {loading ? 'Searching...' : 'Track'}
          </button>
        </div>
      </motion.div>

      {error && (
        <motion.div 
          className="alert alert-error"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <AlertCircle size={20} />
          {error}
        </motion.div>
      )}

      {updateSuccess && (
        <motion.div 
          className="alert alert-success"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <CheckCircle size={20} />
          {updateSuccess}
        </motion.div>
      )}

      {produce && (
        <>
          {/* Product Information Card */}
          <motion.div 
            className="card mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="card-header">
              <Package size={24} style={{ color: '#48bb78' }} />
              <h3 className="card-title">Product Information</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Tag size={18} style={{ color: '#48bb78' }} />
                  <span style={{ fontWeight: '600', color: '#2d3748' }}>Product Details</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div><strong>Name:</strong> {produce.name}</div>
                  {produce.variety && <div><strong>Variety:</strong> {produce.variety}</div>}
                  <div><strong>Quantity:</strong> {produce.quantity} {produce.unit}</div>
                  {produce.price > 0 && <div><strong>Price:</strong> ₹{produce.price} per {produce.unit}</div>}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <strong>Organic:</strong> 
                    {produce.organicCertified ? (
                      <span style={{ color: '#48bb78' }}>✓ Certified</span>
                    ) : (
                      <span style={{ color: '#718096' }}>Not Certified</span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <User size={18} style={{ color: '#48bb78' }} />
                  <span style={{ fontWeight: '600', color: '#2d3748' }}>Farm Information</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div><strong>Farmer:</strong> {produce.farmer}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={14} />
                    <span>{produce.farmLocation}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} />
                    <span>Harvested: {new Date(produce.harvestDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Shield size={18} style={{ color: '#48bb78' }} />
                  <span style={{ fontWeight: '600', color: '#2d3748' }}>Blockchain Info</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div><strong>Produce ID:</strong> <code style={{ background: '#f7fafc', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.875rem' }}>{produce.id}</code></div>
                  <div><strong>Current Stage:</strong> 
                    <span 
                      className="status-badge"
                      style={{ 
                        background: `${getStageColor(produce.currentStage)}20`,
                        color: getStageColor(produce.currentStage),
                        marginLeft: '0.5rem'
                      }}
                    >
                      {produce.currentStage}
                    </span>
                  </div>
                  <div><strong>Registered:</strong> {formatDate(produce.timestamp)}</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
              <button 
                onClick={() => setShowUpdateForm(!showUpdateForm)}
                className="btn btn-secondary"
              >
                <Plus size={18} />
                Update Stage
              </button>
            </div>
          </motion.div>

          {/* Update Stage Form */}
          {showUpdateForm && (
            <motion.div 
              className="card mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <div className="card-header">
                <Plus size={24} style={{ color: '#48bb78' }} />
                <h3 className="card-title">Update Supply Chain Stage</h3>
              </div>

              <form onSubmit={handleUpdateStage}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="stage">New Stage *</label>
                    <select
                      id="stage"
                      name="stage"
                      className="form-select"
                      value={updateData.stage}
                      onChange={(e) => setUpdateData({...updateData, stage: e.target.value})}
                      required
                    >
                      <option value="">Select Stage</option>
                      {stages.map(stage => (
                        <option key={stage} value={stage}>
                          {stage.charAt(0).toUpperCase() + stage.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="actor">Actor/Company *</label>
                    <input
                      type="text"
                      id="actor"
                      name="actor"
                      className="form-input"
                      value={updateData.actor}
                      onChange={(e) => setUpdateData({...updateData, actor: e.target.value})}
                      placeholder="Company or person handling the produce"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="location">Location *</label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      className="form-input"
                      value={updateData.location}
                      onChange={(e) => setUpdateData({...updateData, location: e.target.value})}
                      placeholder="Current location"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="details">Additional Details</label>
                  <textarea
                    id="details"
                    name="details"
                    className="form-textarea"
                    value={updateData.details}
                    onChange={(e) => setUpdateData({...updateData, details: e.target.value})}
                    placeholder="Any additional information about this stage update"
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={updateLoading}
                  >
                    {updateLoading ? (
                      <>
                        <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <CheckCircle size={18} />
                        Update Stage
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowUpdateForm(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Supply Chain Timeline */}
          <motion.div 
            className="card"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="card-header">
              <MapPin size={24} style={{ color: '#48bb78' }} />
              <h3 className="card-title">Supply Chain Timeline</h3>
            </div>

            <div className="timeline">
              {produce.history.map((event, index) => (
                <motion.div 
                  key={index}
                  className="timeline-item"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="timeline-stage" style={{ color: getStageColor(event.stage) }}>
                    {event.stage.charAt(0).toUpperCase() + event.stage.slice(1)}
                  </div>
                  <div className="timeline-details">{event.details}</div>
                  <div className="timeline-meta">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <User size={12} />
                      {event.actor}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={12} />
                      {event.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={12} />
                      {formatDate(event.timestamp)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}

      {!produce && !loading && !error && (
        <motion.div 
          className="card text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Search size={64} style={{ color: '#cbd5e0', marginBottom: '1rem' }} />
          <h3 style={{ color: '#4a5568', marginBottom: '0.5rem' }}>Search for Produce</h3>
          <p style={{ color: '#718096' }}>Enter a produce ID to track its journey through the supply chain</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TrackProduce;