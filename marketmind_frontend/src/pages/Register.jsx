import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios'; // using api instance directly for register if not in context fully (context has it though)

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
        password_confirm: ''
    });
    const { login } = useAuth(); // Log in after register? Or just redirect to login
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register/', formData);
            navigate('/login');
        } catch (err) {
            setError(JSON.stringify(err.response?.data) || 'Registration failed');
        }
    };

    return (
        <div className="auth-page animate-fade-in">
            <div className="auth-card glass-card">
                <div className="auth-header">
                    <h1>MarketMind</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Create your account to start generating</p>
                </div>

                {error && <p className="error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Address</label>
                        <input name="email" type="email" placeholder="name@company.com" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Username</label>
                        <input name="username" type="text" placeholder="marketing_pro" onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Password</label>
                        <input name="password" type="password" placeholder="••••••••" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Confirm Password</label>
                        <input name="password_confirm" type="password" placeholder="••••••••" onChange={handleChange} required />
                    </div>

                    <button type="submit" style={{ width: '100%', marginTop: '1rem' }}>
                        Register Account
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Already have an account? <Link to="/login">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
