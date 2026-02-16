import React, { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout, refreshUser } = useAuth();
    const [formData, setFormData] = useState({
        content_type: 'instagram',
        business_name: '',
        goal: '',
        tone: 'professional'
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);
        setCopied(false);
        try {
            const response = await api.post('/content/generate/', formData);
            setResult(response.data);
            refreshUser(); // Update generation count
        } catch (err) {
            setError(err.response?.data?.detail || 'Generation failed');
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (result?.generated_content) {
            navigator.clipboard.writeText(result.generated_content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="container dashboard-container animate-fade-in">
            <header className="dashboard-header">
                <h1>MarketMind</h1>
                <nav>
                    <Link to="/history" className="nav-link">Generation History</Link>
                    <button onClick={logout} style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'none', border: '1px solid var(--border-color)' }}>
                        Logout
                    </button>
                </nav>
            </header>

            <div className="stats-bar">
                <div>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Welcome back, {user?.username || user?.email}</h2>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Ready to craft some high-converting copy today?</p>
                </div>
                <div className="usage-badge">
                    Credits: {user?.monthly_generation_count || 0} / 20 used
                </div>
            </div>

            <main className="dashboard-main">
                <section className="generation-form-section glass-card">
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--accent-primary)' }}>✦</span> Create New Campaign
                    </h3>
                    <form onSubmit={handleSubmit} className="generation-form">
                        <div className="form-group">
                            <label>Campaign Content Type</label>
                            <select name="content_type" value={formData.content_type} onChange={handleChange}>
                                <option value="instagram">Instagram Post</option>
                                <option value="whatsapp">WhatsApp Message</option>
                                <option value="email">Email Newsletter</option>
                                <option value="product">Product Description</option>
                                <option value="sales_script">Sales Script</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Business Name</label>
                            <input
                                name="business_name"
                                placeholder="e.g. Acme Marketing Lab"
                                value={formData.business_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Marketing Goal & Strategy</label>
                            <textarea
                                name="goal"
                                placeholder="e.g. Launching our new eco-friendly water bottle line. Focus on durability and sustainability."
                                value={formData.goal}
                                onChange={handleChange}
                                required
                                rows="4"
                            />
                        </div>

                        <div className="form-group">
                            <label>Brand Voice</label>
                            <select name="tone" value={formData.tone} onChange={handleChange}>
                                <option value="professional">Professional & Authoritative</option>
                                <option value="friendly">Friendly & Casual</option>
                                <option value="persuasive">Persuasive & Urgent</option>
                                <option value="creative">Creative & Playful</option>
                            </select>
                        </div>

                        <button type="submit" disabled={loading} className="generate-btn" style={{ width: '100%', marginTop: '1rem' }}>
                            {loading ? 'Crafting Magic...' : 'Generate Copy Now'}
                        </button>
                    </form>
                    {error && <div className="error" style={{ marginTop: '1rem' }}>{error}</div>}
                </section>

                <section className="result-section glass-card">
                    <h3 style={{ marginBottom: '1.5rem' }}>AI Generated Result</h3>
                    <div className="result-card">
                        {result ? (
                            <>
                                <pre className="result-content">{result.generated_content}</pre>
                                <button onClick={handleCopy} className="copy-btn">
                                    {copied ? '✓ Content Copied' : '❐ Copy to Clipboard'}
                                </button>
                            </>
                        ) : (
                            <div className="empty-state">
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>✦</div>
                                    <p>Your generated content will appear here.</p>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fill in the details on the left to get started.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
