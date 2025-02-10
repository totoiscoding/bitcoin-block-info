import React, { useState, useEffect } from "react";
import axios from "axios";

const BLOCKSTREAM_API = "https://blockstream.info/api";

interface BlockData {
    id: string;
    height: number;
    timestamp: number;
    tx_count: number;
    size: number;
    weight: number;
}

const BlockInfo: React.FC = () => {
    const [block, setBlock] = useState<BlockData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBlockData = async () => {
            try {
                const hashResponse = await axios.get(`${BLOCKSTREAM_API}/blocks/tip/hash`);
                const latestBlockHash = hashResponse.data;
                const blockResponse = await axios.get(`${BLOCKSTREAM_API}/block/${latestBlockHash}`);
                setBlock(blockResponse.data);
            } catch (err) {
                setError("Failed to fetch Bitcoin block data.");
            } finally {
                setLoading(false);
            }
        };

        fetchBlockData();
    }, []);

    if (loading) return <p>Loading block data...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "10px", maxWidth: "600px", margin: "20px auto" }}>
            <h2>🚀 Bitcoin Block Explorer</h2>
            <p><strong>🔹 Block Height:</strong> {block?.height}</p>
            <p><strong>🔹 Block Hash:</strong> {block?.id}</p>
            <p><strong>🔹 Timestamp:</strong> {new Date(block!.timestamp * 1000).toLocaleString()}</p>
            <p><strong>🔹 Transactions:</strong> {block?.tx_count}</p>
            <p><strong>🔹 Block Size:</strong> {block?.size} bytes</p>
            <p><strong>🔹 Block Weight:</strong> {block?.weight} weight-units</p>
        </div>
    );
};

export default BlockInfo;
