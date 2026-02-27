import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Mail, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ minHeight: '100vh' }}>
            <nav className="navbar">
                <div className="nav-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            borderRadius: '0.5rem',
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '1.25rem'
                        }}>
                            M
                        </div>
                        <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>ModernAuth</span>
                    </div>
                    <button onClick={handleLogout} className="btn" style={{ width: 'auto', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                        <LogOut size={18} style={{ marginRight: '0.5rem' }} />
                        Sign out
                    </button>
                </div>
            </nav>

            <main style={{ padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
                <div className="user-card">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="user-header"
                    >
                        <div className="avatar">
                            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                        </div>
                        <div>
                            <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>
                                Welcome back, {user?.firstName}! 👋
                            </h1>
                            <p className="form-subtitle">Here is your account information.</p>
                        </div>
                    </motion.div>

                    <div className="info-grid">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="info-item"
                        >
                            <div className="info-icon"><UserIcon size={20} /></div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>First Name</p>
                                <p style={{ fontWeight: '600' }}>{user?.firstName}</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 }}
                            className="info-item"
                        >
                            <div className="info-icon"><UserIcon size={20} /></div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>Last Name</p>
                                <p style={{ fontWeight: '600' }}>{user?.lastName}</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="info-item"
                        >
                            <div className="info-icon"><Mail size={20} /></div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>Email Address</p>
                                <p style={{ fontWeight: '600' }}>{user?.email}</p>
                            </div>
                        </motion.div>

                        {user?.createdAt && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="info-item"
                            >
                                <div className="info-icon"><Calendar size={20} /></div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>Member Since</p>
                                    <p style={{ fontWeight: '600' }}>{new Date(user.createdAt).toLocaleDateString()}</p>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
