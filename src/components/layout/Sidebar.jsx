import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    UserCircle,
    CalendarRange,
    History,
    CheckSquare,
    LogOut,
    Settings as SettingsIcon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';
import icon from '../../assets/icon.png';

const Sidebar = () => {
    const { user, logout, isCollapsed, setIsCollapsed, checkPermission } = useAuth();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Apply Leave', icon: CalendarDays, path: '/apply-leave' },
        { name: 'My Leaves', icon: ClipboardList, path: '/my-leaves' },
        { name: 'Leave Calendar', icon: CalendarRange, path: '/calendar' },
        { name: 'Timesheet Entry', icon: CheckSquare, path: '/timesheet' },
        { name: 'Timesheet History', icon: History, path: '/timesheet-history' },
        { name: 'Settings', icon: SettingsIcon, path: '/settings' },
    ];

    if (checkPermission('teamlead')) {
        menuItems.push({ name: 'Approvals', icon: CheckSquare, path: '/approvals' });
    }

    return (
        <div style={{
            ...styles.sidebar,
            width: isCollapsed ? '80px' : 'var(--sidebar-width)',
        }}>
            <div style={styles.logoContainer}>
                <div style={styles.logoIcon}>
                    <img src={icon} alt="Logo" style={{ width: '24px', height: '24px' }} />
                </div>
                {!isCollapsed && <h2 style={styles.logoText}>Tecnoprism</h2>}
            </div>

            <nav style={styles.nav}>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        style={({ isActive }) => ({
                            ...styles.navLink,
                            backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                            color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)',
                            justifyContent: isCollapsed ? 'center' : 'flex-start',
                            padding: isCollapsed ? '0.75rem' : '0.75rem 1rem',
                        })}
                        title={isCollapsed ? item.name : ''}
                    >
                        <item.icon size={20} />
                        {!isCollapsed && <span style={styles.navText}>{item.name}</span>}
                    </NavLink>
                ))}
            </nav>

            <div style={styles.logoutContainer}>
                <button
                    onClick={logout}
                    style={{
                        ...styles.logoutBtn,
                        justifyContent: isCollapsed ? 'center' : 'flex-start',
                    }}
                >
                    <LogOut size={20} />
                    {!isCollapsed && <span>Logout</span>}
                </button>
            </div>

            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                style={styles.collapseToggle}
            >
                {isCollapsed ? '>' : '<'}
            </button>
        </div>
    );
};

const styles = {
    sidebar: {
        height: '100vh',
        backgroundColor: '#6366f1',
        color: '#fff',
        position: 'fixed',
        left: 0,
        top: 0,
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        backgroundImage: 'linear-gradient(180deg, #6366f1 0%, #4f46e5 100%)',
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    logoContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '2.5rem',
        padding: '0.5rem',
        overflow: 'hidden',
    },
    logoIcon: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        padding: '0.5rem',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    logoText: {
        fontSize: '1.25rem',
        fontWeight: '700',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
    },
    nav: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        flex: 1,
    },
    navLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        borderRadius: '12px',
        transition: 'all 0.2s ease',
        fontSize: '0.925rem',
        fontWeight: '500',
        textDecoration: 'none',
    },
    navText: {
        whiteSpace: 'nowrap',
    },
    logoutContainer: {
        marginTop: 'auto',
        paddingTop: '1rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    },
    logoutBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        width: '100%',
        padding: '0.75rem 1rem',
        backgroundColor: 'transparent',
        border: 'none',
        color: 'rgba(255, 255, 255, 0.9)',
        cursor: 'pointer',
        borderRadius: '12px',
        transition: 'all 0.2s',
        fontSize: '1rem',
        fontWeight: '600',
    },
    collapseToggle: {
        position: 'absolute',
        right: '-12px',
        top: '40px',
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: '#fff',
        border: '1px solid var(--border)',
        color: 'var(--primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-sm)',
        fontSize: '12px',
        fontWeight: 'bold',
        zIndex: 101,
    }
};

export default Sidebar;
