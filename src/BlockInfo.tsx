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
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="max-w-lg bg-white shadow-lg rounded-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">🚀 Bitcoin Block Explorer</h2>
                <div className="space-y-2 text-gray-700">
                    <p><strong className="text-gray-900">🔹 Block Height:</strong> {block?.height}</p>
                    <p><strong className="text-gray-900">🔹 Block Hash:</strong> {block?.id}</p>
                    <p><strong className="text-gray-900">🔹 Timestamp:</strong> {new Date(block!.timestamp * 1000).toLocaleString()}</p>
                    <p><strong className="text-gray-900">🔹 Transactions:</strong> {block?.tx_count}</p>
                    <p><strong className="text-gray-900">🔹 Block Size:</strong> {block?.size} bytes</p>
                    <p><strong className="text-gray-900">🔹 Block Weight:</strong> {block?.weight} weight-units</p>
                </div>
            </div>
        </div>
    );

};

export default BlockInfo;
