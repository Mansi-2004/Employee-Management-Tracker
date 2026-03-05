import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Bell, Camera, Save, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
    const { user, updateProfile } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [profileData, setProfileData] = useState({
        name: user.name,
        email: 'admin@tecnoprism.com', // Mock email
        designation: user.designation,
        bio: 'Software Developer passionate about building high-quality applications.'
    });

    const [passwordData, setPasswordData] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const saveProfile = (e) => {
        e.preventDefault();
        updateProfile({ name: profileData.name, designation: profileData.designation });
        toast.success('Profile updated successfully!');
    };

    const savePassword = (e) => {
        e.preventDefault();
        if (passwordData.new !== passwordData.confirm) {
            toast.error('Passwords do not match');
            return;
        }
        toast.success('Password changed successfully!');
        setPasswordData({ current: '', new: '', confirm: '' });
    };

    return (
        <DashboardLayout title="Settings">
            <div style={styles.container}>
                <div style={styles.sidebar}>
                    <button
                        style={{ ...styles.tabBtn, backgroundColor: activeTab === 'profile' ? '#eff6ff' : 'transparent', color: activeTab === 'profile' ? '#2563eb' : '#64748b' }}
                        onClick={() => setActiveTab('profile')}
                    >
                        <User size={18} />
                        <span>Profile</span>
                    </button>
                    <button
                        style={{ ...styles.tabBtn, backgroundColor: activeTab === 'password' ? '#eff6ff' : 'transparent', color: activeTab === 'password' ? '#2563eb' : '#64748b' }}
                        onClick={() => setActiveTab('password')}
                    >
                        <Lock size={18} />
                        <span>Password</span>
                    </button>
                    <button
                        style={{ ...styles.tabBtn, backgroundColor: activeTab === 'notifications' ? '#eff6ff' : 'transparent', color: activeTab === 'notifications' ? '#2563eb' : '#64748b' }}
                        onClick={() => setActiveTab('notifications')}
                    >
                        <Bell size={18} />
                        <span>Notifications</span>
                    </button>
                </div>

                <div className="card" style={styles.content}>
                    {activeTab === 'profile' && (
                        <form onSubmit={saveProfile} style={styles.form}>
                            <div style={styles.header}>
                                <h3 style={styles.title}>Public Profile</h3>
                                <p style={styles.subtitle}>Update your personal information and profile picture.</p>
                            </div>

                            <div style={styles.avatarSection}>
                                <div style={styles.avatarWrapper}>
                                    <img src={user.avatar} alt="Avatar" style={styles.avatar} />
                                    <button type="button" style={styles.cameraBtn}><Camera size={16} /></button>
                                </div>
                                <div style={styles.avatarInfo}>
                                    <h4 style={styles.avatarTitle}>Profile Picture</h4>
                                    <p style={styles.avatarDesc}>PNG, JPG or GIF. Max 800K.</p>
                                </div>
                            </div>

                            <div style={styles.inputGrid}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Full Name</label>
                                    <input
                                        name="name"
                                        style={styles.input}
                                        value={profileData.name}
                                        onChange={handleProfileChange}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Email Address</label>
                                    <input
                                        name="email"
                                        style={{ ...styles.input, backgroundColor: '#f8fafc' }}
                                        value={profileData.email}
                                        disabled
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Designation</label>
                                    <input
                                        name="designation"
                                        style={styles.input}
                                        value={profileData.designation}
                                        onChange={handleProfileChange}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Phone Number</label>
                                    <input style={styles.input} defaultValue="+1 (555) 000-0000" />
                                </div>
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Bio</label>
                                <textarea
                                    name="bio"
                                    style={{ ...styles.input, minHeight: '100px', resize: 'vertical' }}
                                    value={profileData.bio}
                                    onChange={handleProfileChange}
                                />
                            </div>

                            <div style={styles.actionRow}>
                                <button type="submit" style={styles.saveBtn}>
                                    <Save size={18} />
                                    <span>Save Changes</span>
                                </button>
                            </div>
                        </form>
                    )}

                    {activeTab === 'password' && (
                        <form onSubmit={savePassword} style={styles.form}>
                            <div style={styles.header}>
                                <h3 style={styles.title}>Password Management</h3>
                                <p style={styles.subtitle}>Secure your account with a strong password.</p>
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Current Password</label>
                                <input
                                    type="password"
                                    name="current"
                                    style={styles.input}
                                    value={passwordData.current}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter current password"
                                    required
                                />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>New Password</label>
                                <input
                                    type="password"
                                    name="new"
                                    style={styles.input}
                                    value={passwordData.new}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter new password"
                                    required
                                />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Confirm New Password</label>
                                <input
                                    type="password"
                                    name="confirm"
                                    style={styles.input}
                                    value={passwordData.confirm}
                                    onChange={handlePasswordChange}
                                    placeholder="Confirm new password"
                                    required
                                />
                            </div>

                            <div style={styles.actionRow}>
                                <button type="submit" style={styles.saveBtn}>
                                    <Save size={18} />
                                    <span>Update Password</span>
                                </button>
                            </div>
                        </form>
                    )}

                    {activeTab === 'notifications' && (
                        <div style={styles.form}>
                            <div style={styles.header}>
                                <h3 style={styles.title}>Notification Settings</h3>
                                <p style={styles.subtitle}>Choose how you want to be notified.</p>
                            </div>

                            <div style={styles.notifList}>
                                {[
                                    { title: 'Email Notifications', desc: 'Receive daily updates and alerts via email.' },
                                    { title: 'Desktop Alerts', desc: 'Show browser notifications for urgent tasks.' },
                                    { title: 'New Leave Requests', desc: 'Get notified when a team member applies for leave.' },
                                    { title: 'Timesheet Reminders', desc: 'Remind me to log my hours at the end of the day.' }
                                ].map((notif, i) => (
                                    <div key={i} style={styles.notifItem}>
                                        <div>
                                            <h4 style={styles.notifTitle}>{notif.title}</h4>
                                            <p style={styles.notifDesc}>{notif.desc}</p>
                                        </div>
                                        <input type="checkbox" defaultChecked={i < 2} style={{ width: '20px', height: '20px' }} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

const styles = {
    container: {
        display: 'grid',
        gridTemplateColumns: '240px 1fr',
        gap: '2rem',
        alignItems: 'start',
    },
    sidebar: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    tabBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: '12px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '0.925rem',
        fontWeight: '600',
        transition: 'all 0.2s',
        textAlign: 'left',
    },
    content: {
        padding: '2.5rem',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    header: {
        marginBottom: '0.5rem',
    },
    title: {
        fontSize: '1.25rem',
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: '0.25rem',
    },
    subtitle: {
        fontSize: '0.875rem',
        color: '#64748b',
    },
    avatarSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '1.5rem',
        backgroundColor: '#f8fafc',
        borderRadius: '16px',
        border: '1px dashed #e2e8f0',
    },
    avatarWrapper: {
        position: 'relative',
    },
    avatar: {
        width: '80px',
        height: '80px',
        borderRadius: '24px',
        objectFit: 'cover',
    },
    cameraBtn: {
        position: 'absolute',
        bottom: '-4px',
        right: '-4px',
        width: '32px',
        height: '32px',
        borderRadius: '10px',
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
    },
    avatarInfo: {
        flex: 1,
    },
    avatarTitle: {
        fontSize: '1rem',
        fontWeight: '700',
        marginBottom: '0.25rem',
    },
    avatarDesc: {
        fontSize: '0.825rem',
        color: '#64748b',
    },
    inputGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1.5rem',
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
    input: {
        padding: '0.75rem 1rem',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        fontSize: '0.925rem',
        outline: 'none',
        transition: 'all 0.2s',
    },
    actionRow: {
        display: 'flex',
        justifyContent: 'flex-end',
        paddingTop: '1rem',
        borderTop: '1px solid #f1f5f9',
    },
    saveBtn: {
        backgroundColor: '#2563eb',
        color: '#fff',
        border: 'none',
        padding: '0.75rem 1.5rem',
        borderRadius: '12px',
        fontSize: '0.925rem',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    notifList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    notifItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        borderRadius: '12px',
        border: '1px solid #f1f5f9',
    },
    notifTitle: {
        fontSize: '0.925rem',
        fontWeight: '700',
        marginBottom: '0.125rem',
    },
    notifDesc: {
        fontSize: '0.825rem',
        color: '#64748b',
    }
};

export default Settings;
