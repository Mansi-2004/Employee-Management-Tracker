import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, UserPlus, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import icon from '../assets/icon.png';

const Signup = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'employee'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div style={styles.container}>
            <div style={styles.loginCard}>
                <div style={styles.header}>
                    <div style={styles.logo}>
                        <img src={icon} alt="Logo" style={styles.logoImg} />
                    </div>
                    <h1 style={styles.title}>Create Account</h1>
                    <p style={styles.subtitle}>Join Tecnoprism and start managing your workspace.</p>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Full Name</label>
                        <div style={styles.inputWrapper}>
                            <User size={18} style={styles.inputIcon} />
                            <input
                                type="text"
                                name="name"
                                style={styles.input}
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={styles.inputWrapper}>
                            <Mail size={18} style={styles.inputIcon} />
                            <input
                                type="email"
                                name="email"
                                style={styles.input}
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Account Type</label>
                        <select
                            name="role"
                            style={{ ...styles.input, paddingLeft: '1rem' }}
                            value={formData.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="employee">Employee</option>
                            <option value="teamlead">Team Lead</option>
                            <option value="manager">Manager</option>
                            <option value="admin">System Admin</option>
                        </select>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.inputWrapper}>
                            <Lock size={18} style={styles.inputIcon} />
                            <input
                                type="password"
                                name="password"
                                style={styles.input}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" style={styles.submitBtn}>
                        <UserPlus size={20} />
                        <span>Create Account</span>
                    </button>
                </form>

                <div style={styles.footer}>
                    <p>Already have an account? <Link to="/login" style={styles.link}>Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8fafc',
        backgroundImage: 'radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.1) 0, transparent 50%), radial-gradient(at 50% 0%, rgba(168, 85, 247, 0.1) 0, transparent 50%)',
    },
    loginCard: {
        width: '100%',
        maxWidth: '480px',
        backgroundColor: '#fff',
        padding: '3rem',
        borderRadius: '24px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        border: '1px solid #f1f5f9',
    },
    header: {
        textAlign: 'center',
        marginBottom: '2.5rem',
    },
    logo: {
        width: '60px',
        height: '60px',
        backgroundColor: '#eff6ff',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.5rem',
    },
    logoImg: {
        width: '32px',
        height: '32px',
    },
    title: {
        fontSize: '2rem',
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: '0.5rem',
        letterSpacing: '-0.02em',
    },
    subtitle: {
        color: '#64748b',
        fontSize: '0.925rem',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#334155',
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '12px',
        color: '#94a3b8',
    },
    input: {
        width: '100%',
        padding: '0.75rem 1rem 0.75rem 2.5rem',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        fontSize: '1rem',
        outline: 'none',
        transition: 'all 0.2s',
    },
    submitBtn: {
        backgroundColor: '#6366f1',
        color: '#fff',
        border: 'none',
        padding: '0.875rem',
        borderRadius: '12px',
        fontSize: '1rem',
        fontWeight: '700',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        transition: 'all 0.2s',
        marginTop: '1rem',
    },
    footer: {
        marginTop: '2rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: '#64748b',
    },
    link: {
        color: '#6366f1',
        fontWeight: '600',
        textDecoration: 'none',
    }
};

export default Signup;
