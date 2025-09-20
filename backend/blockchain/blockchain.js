const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');

class Block {
    constructor(timestamp, data, previousHash = '') {
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
        this.nonce = 0;
        this.blockId = uuidv4();
    }

    calculateHash() {
        return crypto.createHash('sha256')
            .update(this.previousHash + this.timestamp + JSON.stringify(this.data) + this.nonce)
            .digest('hex');
    }

    mineBlock(difficulty) {
        const target = Array(difficulty + 1).join("0");
        while (this.hash.substring(0, difficulty) !== target) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log(`Block mined: ${this.hash}`);
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 2;
        this.pendingTransactions = [];
        this.miningReward = 100;
        this.produce = new Map(); // Store produce information
    }

    createGenesisBlock() {
        return new Block(Date.now(), "Genesis Block", "0");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addTransaction(transaction) {
        if (!transaction.from || !transaction.to) {
            throw new Error('Transaction must include from and to address');
        }
        
        if (!transaction.isValid()) {
            throw new Error('Cannot add invalid transaction to chain');
        }

        this.pendingTransactions.push(transaction);
    }

    minePendingTransactions() {
        const block = new Block(
            Date.now(),
            this.pendingTransactions,
            this.getLatestBlock().hash
        );
        
        block.mineBlock(this.difficulty);
        console.log('Block successfully mined!');
        this.chain.push(block);
        
        this.pendingTransactions = [];
    }

    addProduce(produceData) {
        const produceId = uuidv4();
        const timestamp = Date.now();
        
        const produce = {
            id: produceId,
            ...produceData,
            timestamp,
            currentStage: 'harvested',
            history: [{
                stage: 'harvested',
                timestamp,
                actor: produceData.farmer,
                location: produceData.farmLocation,
                details: 'Produce harvested and recorded on blockchain'
            }]
        };

        this.produce.set(produceId, produce);
        
        // Add transaction to blockchain
        const transaction = new Transaction(
            'system',
            produceData.farmer,
            {
                type: 'produce_registered',
                produceId,
                ...produceData
            }
        );
        
        this.addTransaction(transaction);
        return produceId;
    }

    updateProduceStage(produceId, stage, actor, location, details) {
        const produce = this.produce.get(produceId);
        if (!produce) {
            throw new Error('Produce not found');
        }

        const timestamp = Date.now();
        produce.currentStage = stage;
        produce.history.push({
            stage,
            timestamp,
            actor,
            location,
            details
        });

        this.produce.set(produceId, produce);

        // Add transaction to blockchain
        const transaction = new Transaction(
            actor,
            'system',
            {
                type: 'stage_update',
                produceId,
                stage,
                location,
                details
            }
        );
        
        this.addTransaction(transaction);
        return produce;
    }

    getProduce(produceId) {
        return this.produce.get(produceId);
    }

    getAllProduce() {
        return Array.from(this.produce.values());
    }

    getChainStats() {
        return {
            totalBlocks: this.chain.length,
            totalProduce: this.produce.size,
            pendingTransactions: this.pendingTransactions.length,
            difficulty: this.difficulty
        };
    }

    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true;
    }
}

class Transaction {
    constructor(from, to, data) {
        this.from = from;
        this.to = to;
        this.data = data;
        this.timestamp = Date.now();
        this.transactionId = uuidv4();
    }

    calculateHash() {
        return crypto.createHash('sha256')
            .update(this.from + this.to + JSON.stringify(this.data) + this.timestamp)
            .digest('hex');
    }

    isValid() {
        if (this.from === null) return true;
        return this.calculateHash() !== null;
    }
}

module.exports = { Blockchain, Block, Transaction };