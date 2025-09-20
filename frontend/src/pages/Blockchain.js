import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Hash, Clock, Package, ChevronDown, ChevronUp, Shield, CheckCircle } from 'lucide-react';
import axios from 'axios';

const Blockchain = () => {
  const [blockchain, setBlockchain] = useState({ chain: [], isValid: true });
  const [loading, setLoading] = useState(true);
  const [expandedBlocks, setExpandedBlocks] = useState({});

  useEffect(() => {
    fetchBlockchain();
  }, []);

  const fetchBlockchain = async () => {
    try {
      const response = await axios.get('/api/blockchain');
      if (response.data.success) {
        setBlockchain(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching blockchain:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlockExpansion = (blockId) => {
    setExpandedBlocks(prev => ({
      ...prev,
      [blockId]: !prev[blockId]
    }));
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const truncateHash = (hash) => {
    return `${hash.substring(0, 8)}...${hash.substring(hash.length - 8)}`;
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

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header" style={{ marginBottom: '2rem' }}>
        <Database size={32} style={{ color: '#48bb78' }} />
        <h1 className="card-title" style={{ fontSize: '2rem' }}>Blockchain Explorer</h1>
      </div>

      {/* Blockchain Stats */}
      <motion.div 
        className="card mb-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="card-header">
          <Shield size={24} style={{ color: '#48bb78' }} />
          <h3 className="card-title">Blockchain Status</h3>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#48bb78' }}>
              {blockchain.chain.length}
            </div>
            <div style={{ color: '#4a5568', fontSize: '0.875rem' }}>Total Blocks</div>
          </div>
          
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: blockchain.isValid ? '#48bb78' : '#e53e3e' }}>
              {blockchain.isValid ? <CheckCircle size={32} /> : '✗'}
            </div>
            <div style={{ color: '#4a5568', fontSize: '0.875rem' }}>Chain Validity</div>
          </div>
        </div>
      </motion.div>

      {/* Blocks */}
      <div className="blockchain-container">
        {blockchain.chain.map((block, index) => (
          <motion.div
            key={block.blockId || index}
            className="block-card"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <div className="block-header">
              <div>
                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>
                  Block #{index}
                </h4>
                <div className="block-id">
                  {formatDate(block.timestamp)}
                </div>
              </div>
              
              <button
                onClick={() => toggleBlockExpansion(block.blockId || index)}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: 'white',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {expandedBlocks[block.blockId || index] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
              <div>
                <strong>Hash:</strong>
                <div className="block-hash">{truncateHash(block.hash)}</div>
              </div>
              
              <div>
                <strong>Previous Hash:</strong>
                <div className="block-hash">{truncateHash(block.previousHash)}</div>
              </div>
              
              <div>
                <strong>Nonce:</strong>
                <div style={{ fontFamily: 'Monaco, monospace' }}>{block.nonce}</div>
              </div>
            </div>

            {expandedBlocks[block.blockId || index] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden' }}
              >
                <div className="transactions-list">
                  <h5 style={{ margin: '1rem 0 0.5rem 0', color: 'rgba(255, 255, 255, 0.9)' }}>
                    Transactions ({Array.isArray(block.data) ? block.data.length : block.data === "Genesis Block" ? 0 : 1})
                  </h5>
                  
                  {Array.isArray(block.data) ? (
                    block.data.length > 0 ? (
                      block.data.map((transaction, txIndex) => (
                        <div key={txIndex} className="transaction-item">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600' }}>
                              {transaction.data?.type || 'Transaction'}
                            </span>
                            <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>
                              {formatDate(transaction.timestamp)}
                            </span>
                          </div>
                          
                          <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                            <div><strong>From:</strong> {transaction.from}</div>
                            <div><strong>To:</strong> {transaction.to}</div>
                            {transaction.data?.produceId && (
                              <div><strong>Produce ID:</strong> {transaction.data.produceId}</div>
                            )}
                            {transaction.data?.stage && (
                              <div><strong>Stage:</strong> {transaction.data.stage}</div>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{ padding: '1rem', textAlign: 'center', opacity: 0.7 }}>
                        No transactions in this block
                      </div>
                    )
                  ) : (
                    <div className="transaction-item">
                      <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Genesis Block</div>
                      <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                        This is the first block in the blockchain
                      </div>
                    </div>
                  )}
                </div>
                
                <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px' }}>
                  <strong>Full Hash:</strong>
                  <div style={{ fontFamily: 'Monaco, monospace', fontSize: '0.75rem', wordBreak: 'break-all', marginTop: '0.25rem' }}>
                    {block.hash}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {blockchain.chain.length === 0 && (
        <motion.div 
          className="card text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Database size={64} style={{ color: '#cbd5e0', marginBottom: '1rem' }} />
          <h3 style={{ color: '#4a5568', marginBottom: '0.5rem' }}>No Blocks Found</h3>
          <p style={{ color: '#718096' }}>The blockchain is empty. Register some produce to see blocks.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Blockchain;