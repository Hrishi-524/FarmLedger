import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Upload, CheckCircle, AlertCircle, QrCode, Download, Package, Copy } from 'lucide-react';
import QRCode from 'qrcode.react';
import axios from 'axios';

const RegisterProduce = () => {
  const [formData, setFormData] = useState({
    name: '',
    variety: '',
    quantity: '',
    unit: 'kg',
    farmer: '',
    farmLocation: '',
    harvestDate: new Date().toISOString().split('T')[0],
    organicCertified: false,
    price: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [qrCode, setQrCode] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await axios.post('/api/produce', formData);
      
      if (response.data.success) {
        setSuccess(response.data.data);
        // We'll generate QR code on frontend with just the tracking URL
        
        // Reset form
        setFormData({
          name: '',
          variety: '',
          quantity: '',
          unit: 'kg',
          farmer: '',
          farmLocation: '',
          harvestDate: new Date().toISOString().split('T')[0],
          organicCertified: false,
          price: ''
        });
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to register produce');
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    const canvas = document.querySelector('#qr-code canvas');
    if (canvas) {
      const url = canvas.toDataURL();
      const a = document.createElement('a');
      a.download = `${success.produceId}-qr.png`;
      a.href = url;
      a.click();
    }
  };

  const produceTypes = [
    'Tomatoes', 'Potatoes', 'Onions', 'Carrots', 'Cabbage', 'Spinach',
    'Wheat', 'Rice', 'Corn', 'Soybeans', 'Apples', 'Bananas',
    'Oranges', 'Grapes', 'Strawberries', 'Other'
  ];

  const units = ['kg', 'tons', 'pounds', 'boxes', 'bags'];

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header" style={{ marginBottom: '2rem' }}>
        <Plus size={32} style={{ color: '#48bb78' }} />
        <h1 className="card-title" style={{ fontSize: '2rem' }}>Register Agricultural Produce</h1>
      </div>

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

      {success && (
        <motion.div 
          className="card mb-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card-header">
            <QrCode size={24} style={{ color: '#48bb78' }} />
            <h3 className="card-title">Registration Successful!</h3>
          </div>
          
          <div className="qr-container">
            <div id="qr-code" className="qr-code">
              {(() => {
                try {
                  const trackingUrl = `http://localhost:3000/track/${success.produceId}`;
                  return (
                    <QRCode 
                      value={trackingUrl}
                      size={200}
                      level="L"
                      includeMargin={true}
                      bgColor="#FFFFFF"
                      fgColor="#000000"
                    />
                  );
                } catch (error) {
                  console.error('QR Code error:', error);
                  return (
                    <div style={{ 
                      width: 200, 
                      height: 200, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      background: '#f7fafc',
                      border: '2px dashed #cbd5e0',
                      borderRadius: '8px',
                      color: '#4a5568',
                      textAlign: 'center',
                      flexDirection: 'column',
                      gap: '0.5rem'
                    }}>
                      <Package size={32} />
                      <div>QR Code Error</div>
                      <small>Use Produce ID to track</small>
                    </div>
                  );
                }
              })()}
            </div>
            <p style={{ marginTop: '1rem', color: '#4a5568' }}>
              Produce ID: <strong>{success.produceId}</strong>
            </p>
            <p style={{ marginBottom: '1rem', color: '#718096' }}>
              Use this ID to track your produce: <br />
              <code style={{ background: '#f7fafc', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                {success.produceId}
              </code>
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={downloadQR} className="btn btn-secondary">
                <Download size={18} />
                Download QR Code
              </button>
              <button 
                onClick={() => navigator.clipboard.writeText(success.produceId)}
                className="btn btn-secondary"
              >
                Copy ID
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div 
        className="card"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: success ? 0.4 : 0.2 }}
      >
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            
            {/* Product Information */}
            <div>
              <h3 style={{ marginBottom: '1.5rem', color: '#2d3748', borderBottom: '2px solid #48bb78', paddingBottom: '0.5rem' }}>
                Product Information
              </h3>
              
              <div className="form-group">
                <label className="form-label" htmlFor="name">Product Name *</label>
                <select
                  id="name"
                  name="name"
                  className="form-select"
                  value={formData.name}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Product</option>
                  {produceTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="variety">Variety</label>
                <input
                  type="text"
                  id="variety"
                  name="variety"
                  className="form-input"
                  value={formData.variety}
                  onChange={handleChange}
                  placeholder="e.g., Cherry, Roma, Beefsteak"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="quantity">Quantity *</label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    className="form-input"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="unit">Unit</label>
                  <select
                    id="unit"
                    name="unit"
                    className="form-select"
                    value={formData.unit}
                    onChange={handleChange}
                  >
                    {units.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="price">Price per Unit (₹)</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  className="form-input"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Farm Information */}
            <div>
              <h3 style={{ marginBottom: '1.5rem', color: '#2d3748', borderBottom: '2px solid #48bb78', paddingBottom: '0.5rem' }}>
                Farm Information
              </h3>

              <div className="form-group">
                <label className="form-label" htmlFor="farmer">Farmer Name *</label>
                <input
                  type="text"
                  id="farmer"
                  name="farmer"
                  className="form-input"
                  value={formData.farmer}
                  onChange={handleChange}
                  required
                  placeholder="Enter farmer's name"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="farmLocation">Farm Location *</label>
                <input
                  type="text"
                  id="farmLocation"
                  name="farmLocation"
                  className="form-input"
                  value={formData.farmLocation}
                  onChange={handleChange}
                  required
                  placeholder="City, State, Country"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="harvestDate">Harvest Date</label>
                <input
                  type="date"
                  id="harvestDate"
                  name="harvestDate"
                  className="form-input"
                  value={formData.harvestDate}
                  onChange={handleChange}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    name="organicCertified"
                    checked={formData.organicCertified}
                    onChange={handleChange}
                    style={{ width: 'auto' }}
                  />
                  <span className="form-label" style={{ margin: 0 }}>Organic Certified</span>
                </label>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '200px' }}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                  Registering...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Register Produce
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>

      <motion.div 
        className="card mt-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="card-header">
          <CheckCircle size={24} style={{ color: '#48bb78' }} />
          <h3 className="card-title">What Happens Next?</h3>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              background: 'rgba(72, 187, 120, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1rem',
              color: '#48bb78'
            }}>
              1
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: '#2d3748' }}>Blockchain Registration</h4>
            <p style={{ color: '#4a5568', fontSize: '0.875rem' }}>Your produce is recorded on the blockchain with a unique ID</p>
          </div>

          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              background: 'rgba(72, 187, 120, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1rem',
              color: '#48bb78'
            }}>
              2
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: '#2d3748' }}>QR Code Generation</h4>
            <p style={{ color: '#4a5568', fontSize: '0.875rem' }}>A unique QR code is created for easy tracking and verification</p>
          </div>

          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              background: 'rgba(72, 187, 120, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1rem',
              color: '#48bb78'
            }}>
              3
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: '#2d3748' }}>Supply Chain Tracking</h4>
            <p style={{ color: '#4a5568', fontSize: '0.875rem' }}>Track your produce through every stage of the supply chain</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RegisterProduce;