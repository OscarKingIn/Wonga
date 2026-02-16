import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const History = () => {
    const [history, setHistory] = useState([]);
    const [nextPage, setNextPage] = useState(null);
    const [prevPage, setPrevPage] = useState(null);

    const fetchHistory = async (url = '/content/history/') => {
        try {
            // If url is full URL, extract path or use directly (axios baseURL might duplicate if passed full)
            // But next/prev from DRF are full URLs.
            // Let's handle this: if it starts with http, use it directly (bypass axios instance baseURL logic? No, axios instance appends to baseURL if relative)
            // Actually, best to just use the path or override baseURL.
            // DRF returns absolute URLs usually.
            const response = await api.get(url);
            setHistory(response.data.results);
            setNextPage(response.data.next);
            setPrevPage(response.data.previous);
        } catch (err) {
            console.error("Failed to fetch history", err);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return (
        <div className="container">
            <header>
                <h1>Generation History</h1>
                <Link to="/dashboard">Back to Dashboard</Link>
            </header>
            <ul>
                {history.map(item => (
                    <li key={item.id} className="history-item">
                        <p><strong>Type:</strong> {item.content_type}</p>
                        <p><strong>Date:</strong> {new Date(item.created_at).toLocaleString()}</p>
                        <pre>{item.generated_content.substring(0, 100)}...</pre>
                    </li>
                ))}
            </ul>
            <div className="pagination">
                {prevPage && <button onClick={() => fetchHistory(prevPage)}>Previous</button>}
                {nextPage && <button onClick={() => fetchHistory(nextPage)}>Next</button>}
            </div>
        </div>
    );
};

export default History;
