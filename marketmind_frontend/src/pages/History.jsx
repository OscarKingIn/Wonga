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
        <div className="container animate-fade-in">
            <header className="dashboard-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/dashboard" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '1.5rem' }}>←</Link>
                    <h1>Campaign History</h1>
                </div>
                <Link to="/dashboard" className="nav-link">Return to Dashboard</Link>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem', width: '100%' }}>
                {history.length > 0 ? history.map(item => (
                    <div key={item.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className="usage-badge" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                {item.content_type}
                            </span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                {new Date(item.created_at).toLocaleDateString()}
                            </span>
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', position: 'relative' }}>
                            <pre style={{
                                margin: 0,
                                whiteSpace: 'pre-wrap',
                                fontSize: '0.9rem',
                                color: 'var(--text-secondary)',
                                maxHeight: '150px',
                                overflowY: 'hidden',
                                maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                                WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
                            }}>
                                {item.generated_content}
                            </pre>
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(item.generated_content);
                                        alert('Copied to clipboard!');
                                    }}
                                    style={{ fontSize: '0.75rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', boxShadow: 'none' }}
                                >
                                    Copy Full Text
                                </button>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="glass-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem' }}>
                        <p style={{ color: 'var(--text-muted)' }}>No campaigns generated yet.</p>
                        <Link to="/dashboard"><button style={{ marginTop: '1rem' }}>Create Your First Campaign</button></Link>
                    </div>
                )}
            </div>

            <div className="pagination" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '3rem' }}>
                {prevPage && <button onClick={() => fetchHistory(prevPage)} style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'none' }}>Previous</button>}
                {nextPage && <button onClick={() => fetchHistory(nextPage)}>Next Page</button>}
            </div>
        </div>
    );
};

export default History;
