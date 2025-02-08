import axios from "axios";

// Blockstream API base URL
const BLOCKSTREAM_API = "https://blockstream.info/api";

// TypeScript interface for block data
interface BlockData {
    id: string;
    height: number;
    timestamp: number;
    tx_count: number;
    size: number;
    weight: number;
}

// Function to fetch the latest Bitcoin block hash
async function getLatestBlockHash(): Promise<string> {
    try {
        const response = await axios.get(`${BLOCKSTREAM_API}/blocks/tip/hash`);
        return response.data;
    } catch (error) {
        console.error("Error fetching latest block hash:", error);
        throw error;
    }
}

// Function to fetch block details
async function getBlockData(blockHash: string): Promise<BlockData> {
    try {
        const response = await axios.get(`${BLOCKSTREAM_API}/block/${blockHash}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching block data:", error);
        throw error;
    }
}

// Function to format and display block data
function displayBlockData(block: BlockData) {
    console.log("\n🚀 Bitcoin Block Info 🚀\n");
    console.log(`🔹 Block Height:   ${block.height}`);
    console.log(`🔹 Block Hash:     ${block.id}`);
    console.log(`🔹 Timestamp:      ${new Date(block.timestamp * 1000).toLocaleString()}`);
    console.log(`🔹 Transactions:   ${block.tx_count}`);
    console.log(`🔹 Block Size:     ${block.size} bytes`);
    console.log(`🔹 Block Weight:   ${block.weight} weight-units`);
    console.log("\n=====================================\n");
}

// Main function to fetch and display block info
async function fetchAndDisplayBlock() {
    try {
        const latestBlockHash = await getLatestBlockHash();
        const blockData = await getBlockData(latestBlockHash);
        displayBlockData(blockData);
    } catch (error) {
        console.error("Failed to fetch Bitcoin block data.");
    }
}

// Run the function
fetchAndDisplayBlock();
