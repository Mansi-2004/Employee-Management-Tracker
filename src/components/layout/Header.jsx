import React, { useState } from 'react';
import { Search, Bell, Mail, X, User, MessageSquare, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Header = ({ title }) => {
    const { user, theme, toggleTheme } = useAuth();
    const [msgOpen, setMsgOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [search, setSearch] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            toast(`Searching for: ${search}`, { icon: '🔍' });
        }
    };

    return (
        <header style={styles.header}>
            <div style={styles.titleContainer}>
                <h1 style={styles.title}>{title}</h1>
            </div>

            <div style={styles.actions}>
                <form onSubmit={handleSearch} style={styles.searchContainer}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search..."
                        style={styles.searchInput}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </form>

                <div style={styles.relative}>
                    <button
                        style={styles.iconBtn}
                        title="Messages"
                        onClick={() => { setMsgOpen(!msgOpen); setNotifOpen(false); }}
                    >
                        <Mail size={20} />
                        <span style={styles.badge}>3</span>
                    </button>
                    {msgOpen && (
                        <div style={styles.dropdown}>
                            <div style={styles.dropHeader}>
                                <h4 style={styles.dropTitle}>Messages</h4>
                                <button onClick={() => setMsgOpen(false)} style={styles.closeBtn}><X size={14} /></button>
                            </div>
                            <div style={styles.dropList}>
                                {[
                                    { from: 'Jane Cooper', text: 'Hey, did you check the new leave policy?', time: '5m ago' },
                                    { from: 'Alex Adam', text: 'The timesheet for Project X is pending.', time: '1h ago' },
                                    { from: 'Support', text: 'Your password was changed successfully.', time: '2h ago' }
                                ].map((m, i) => (
                                    <div key={i} style={styles.dropItem}>
                                        <div style={styles.dropAvatar}><User size={14} /></div>
                                        <div style={styles.dropContent}>
                                            <p style={styles.dropName}>{m.from}</p>
                                            <p style={styles.dropText}>{m.text}</p>
                                            <span style={styles.dropTime}>{m.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button style={styles.viewAll}>View All Messages</button>
                        </div>
                    )}
                </div>

                <div style={styles.relative}>
                    <button
                        style={styles.iconBtn}
                        title="Notifications"
                        onClick={() => { setNotifOpen(!notifOpen); setMsgOpen(false); }}
                    >
                        <Bell size={20} />
                        <span style={styles.badge}>5</span>
                    </button>
                    {notifOpen && (
                        <div style={styles.dropdown}>
                            <div style={styles.dropHeader}>
                                <h4 style={styles.dropTitle}>Notifications</h4>
                                <button onClick={() => setNotifOpen(false)} style={styles.closeBtn}><X size={14} /></button>
                            </div>
                            <div style={styles.dropList}>
                                {[
                                    { title: 'Leave Approved', desc: 'Your leave request for March 15 was approved.', type: 'success' },
                                    { title: 'New Request', desc: 'John Doe applied for Sick Leave.', type: 'info' },
                                    { title: 'System Update', desc: 'Maintenance scheduled for 12:00 PM.', type: 'warning' }
                                ].map((n, i) => (
                                    <div key={i} style={styles.dropItem}>
                                        <div style={{ ...styles.dropAvatar, backgroundColor: n.type === 'success' ? '#dcfce7' : '#eff6ff' }}>
                                            <Bell size={14} style={{ color: n.type === 'success' ? '#166534' : '#2563eb' }} />
                                        </div>
                                        <div style={styles.dropContent}>
                                            <p style={styles.dropName}>{n.title}</p>
                                            <p style={styles.dropText}>{n.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button style={styles.viewAll}>View All Notifications</button>
                        </div>
                    )}
                </div>

                <div style={styles.relative}>
                    <button
                        style={styles.iconBtn}
                        title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                        onClick={toggleTheme}
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                </div>

                <div style={styles.userProfile}>
                    <div style={styles.userInfo}>
                        <p style={styles.userName}>{user.name}</p>
                        <p style={styles.userRole}>{user.designation} ({user.role})</p>
                    </div>
                    <img src={user.avatar} alt="User" style={styles.avatar} />
                </div>
            </div>
        </header>
    );
};

const styles = {
    header: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 0',
        marginBottom: '2rem',
    },
    title: {
        fontSize: '1.75rem',
        fontWeight: '700',
        color: 'var(--foreground)',
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
    },
    searchContainer: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    searchIcon: {
        position: 'absolute',
        left: '12px',
        color: 'var(--muted-foreground)',
    },
    searchInput: {
        padding: '0.625rem 1rem 0.625rem 2.5rem',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--card)',
        color: 'var(--foreground)',
        width: '240px',
        fontSize: '0.875rem',
        outline: 'none',
        transition: 'all 0.2s',
    },
    iconBtn: {
        position: 'relative',
        padding: '0.625rem',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--card)',
        color: 'var(--muted-foreground)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s',
    },
    badge: {
        position: 'absolute',
        top: '-5px',
        right: '-5px',
        backgroundColor: 'var(--primary)',
        color: '#fff',
        fontSize: '10px',
        fontWeight: '700',
        width: '18px',
        height: '18px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid var(--card)',
    },
    userProfile: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        paddingLeft: '1rem',
        borderLeft: '1px solid var(--border)',
        cursor: 'pointer',
    },
    userInfo: {
        textAlign: 'right',
    },
    userName: {
        fontSize: '0.925rem',
        fontWeight: '600',
        color: 'var(--foreground)',
    },
    userRole: {
        fontSize: '0.75rem',
        color: 'var(--muted-foreground)',
    },
    avatar: {
        width: '40px',
        height: '40px',
        borderRadius: '12px',
        objectFit: 'cover',
    },
    relative: {
        position: 'relative',
    },
    dropdown: {
        position: 'absolute',
        top: 'calc(100% + 12px)',
        right: 0,
        width: '320px',
        backgroundColor: 'var(--card)',
        borderRadius: '16px',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        zIndex: 1000,
    },
    dropHeader: {
        padding: '1rem 1.25rem',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dropTitle: {
        fontSize: '0.925rem',
        fontWeight: '700',
        color: 'var(--foreground)',
    },
    closeBtn: {
        backgroundColor: 'transparent',
        border: 'none',
        color: 'var(--muted-foreground)',
        cursor: 'pointer',
        display: 'flex',
    },
    dropList: {
        maxHeight: '320px',
        overflowY: 'auto',
    },
    dropItem: {
        padding: '1rem 1.25rem',
        display: 'flex',
        gap: '1rem',
        borderBottom: '1px solid var(--border)',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
    },
    dropAvatar: {
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        backgroundColor: 'var(--muted)',
        color: 'var(--primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    dropContent: {
        flex: 1,
    },
    dropName: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: 'var(--foreground)',
        marginBottom: '2px',
    },
    dropText: {
        fontSize: '0.75rem',
        color: '#64748b',
        lineHeight: '1.4',
    },
    dropTime: {
        fontSize: '0.7rem',
        color: '#94a3b8',
        marginTop: '4px',
        display: 'block',
    },
    viewAll: {
        width: '100%',
        padding: '0.875rem',
        backgroundColor: 'var(--muted)',
        border: 'none',
        fontSize: '0.825rem',
        fontWeight: '600',
        color: 'var(--primary)',
        cursor: 'pointer',
        textAlign: 'center',
    }
};

export default Header;
