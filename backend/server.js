const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const QRCode = require('qrcode');
const { Blockchain, Transaction } = require('./blockchain/blockchain');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize blockchain
const agriChain = new Blockchain();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Routes

// Get blockchain stats
app.get('/api/stats', (req, res) => {
    try {
        const stats = agriChain.getChainStats();
        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Register new produce
app.post('/api/produce', async (req, res) => {
    try {
        const {
            name,
            variety,
            quantity,
            unit,
            farmer,
            farmLocation,
            harvestDate,
            organicCertified,
            price
        } = req.body;

        if (!name || !farmer || !farmLocation || !quantity) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        const produceId = agriChain.addProduce({
            name,
            variety,
            quantity,
            unit: unit || 'kg',
            farmer,
            farmLocation,
            harvestDate: harvestDate || new Date().toISOString(),
            organicCertified: organicCertified || false,
            price: price || 0
        });

        // Generate QR code
        const qrData = JSON.stringify({
            produceId,
            name,
            farmer,
            url: `${req.protocol}://${req.get('host')}/track/${produceId}`
        });

        const qrCode = await QRCode.toDataURL(qrData);

        // Mine pending transactions
        agriChain.minePendingTransactions();

        res.json({
            success: true,
            data: {
                produceId,
                qrCode,
                message: 'Produce registered successfully on blockchain'
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update produce stage
app.put('/api/produce/:id/stage', (req, res) => {
    try {
        const { id } = req.params;
        const { stage, actor, location, details } = req.body;

        if (!stage || !actor || !location) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        const updatedProduce = agriChain.updateProduceStage(
            id,
            stage,
            actor,
            location,
            details || `Produce moved to ${stage} stage`
        );

        // Mine pending transactions
        agriChain.minePendingTransactions();

        res.json({
            success: true,
            data: updatedProduce,
            message: 'Produce stage updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get produce details
app.get('/api/produce/:id', (req, res) => {
    try {
        const { id } = req.params;
        const produce = agriChain.getProduce(id);

        if (!produce) {
            return res.status(404).json({
                success: false,
                message: 'Produce not found'
            });
        }

        res.json({
            success: true,
            data: produce
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get all produce
app.get('/api/produce', (req, res) => {
    try {
        const allProduce = agriChain.getAllProduce();
        res.json({
            success: true,
            data: allProduce
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get blockchain data
app.get('/api/blockchain', (req, res) => {
    try {
        res.json({
            success: true,
            data: {
                chain: agriChain.chain,
                isValid: agriChain.isChainValid()
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Generate QR code for existing produce
app.get('/api/produce/:id/qr', async (req, res) => {
    try {
        const { id } = req.params;
        const produce = agriChain.getProduce(id);

        if (!produce) {
            return res.status(404).json({
                success: false,
                message: 'Produce not found'
            });
        }

        const qrData = JSON.stringify({
            produceId: id,
            name: produce.name,
            farmer: produce.farmer,
            url: `${req.protocol}://${req.get('host')}/track/${id}`
        });

        const qrCode = await QRCode.toDataURL(qrData);

        res.json({
            success: true,
            data: {
                qrCode,
                produceId: id
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'AgriChain API is running',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`🌱 AgriChain server running on port ${PORT}`);
    console.log(`📊 Blockchain initialized with ${agriChain.chain.length} blocks`);
});