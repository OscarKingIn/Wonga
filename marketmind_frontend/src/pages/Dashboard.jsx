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
        <div className="container dashboard-container">
            <header className="dashboard-header">
                <h1>MarketMind</h1>
                <nav>
                    <Link to="/history" className="nav-link">History</Link>
                    <button onClick={logout} className="logout-btn">Logout</button>
                </nav>
            </header>

            <div className="stats-bar">
                <span>Welcome, {user?.username || user?.email}</span>
                <span className="usage-badge">
                    Used: {user?.monthly_generation_count || 0} / 20
                </span>
            </div>

            <main className="dashboard-main">
                <section className="generation-form-section">
                    <h3>Generate Content</h3>
                    <form onSubmit={handleSubmit} className="generation-form">
                        <div className="form-group">
                            <label>Content Type</label>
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
                                placeholder="e.g. Acme corp"
                                value={formData.business_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Marketing Goal</label>
                            <textarea
                                name="goal"
                                placeholder="e.g. Promote our new summer sale with 20% off"
                                value={formData.goal}
                                onChange={handleChange}
                                required
                                rows="3"
                            />
                        </div>

                        <div className="form-group">
                            <label>Tone</label>
                            <select name="tone" value={formData.tone} onChange={handleChange}>
                                <option value="professional">Professional</option>
                                <option value="friendly">Friendly</option>
                                <option value="persuasive">Persuasive</option>
                            </select>
                        </div>

                        <button type="submit" disabled={loading} className="generate-btn">
                            {loading ? (
                                <span className="loading-spinner">Generating...</span>
                            ) : 'Generate Content'}
                        </button>
                    </form>
                    {error && <div className="error-message">{error}</div>}
                </section>

                <section className="result-section">
                    <h3>AI Response</h3>
                    <div className="result-card">
                        {result ? (
                            <>
                                <pre className="result-content">{result.generated_content}</pre>
                                <button onClick={handleCopy} className="copy-btn">
                                    {copied ? 'Copied!' : 'Copy to Clipboard'}
                                </button>
                            </>
                        ) : (
                            <div className="empty-state">
                                <p>Fill out the form to generate marketing copy.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
