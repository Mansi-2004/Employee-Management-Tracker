import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import {
    Calendar,
    Clock,
    UserCheck,
    AlertCircle,
    TrendingUp,
    ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { monthlyUsageData, leaveBalances, mockHolidays } from '../data/mockData';

const Dashboard = () => {
    const { user, leaves, balances, holidays, checkPermission } = useAuth();

    const stats = [
        {
            label: 'Annual Leave',
            value: `${balances.annual.total - balances.annual.used - balances.annual.pending}/${balances.annual.total}`,
            sub: 'days left',
            icon: Calendar,
            color: '#f59e0b'
        },
        {
            label: 'Sick Leave',
            value: `${balances.sick.total - balances.sick.used - balances.sick.pending}/${balances.sick.total}`,
            sub: 'days left',
            icon: UserCheck,
            color: '#6366f1'
        },
        {
            label: 'Pending Approvals',
            value: checkPermission('teamlead')
                ? String(leaves.filter(l => l.status === 'pending').length).padStart(2, '0')
                : String(leaves.filter(l => l.status === 'pending' && l.employeeName === user.name).length).padStart(2, '0'),
            sub: 'requests',
            icon: Clock,
            color: '#f43f5e'
        },
        {
            label: 'Upcoming Holidays',
            value: String(holidays.filter(h => new Date(h.date) >= new Date()).length).padStart(2, '0'),
            sub: 'events',
            icon: AlertCircle,
            color: '#10b981'
        },
    ];

    const tasks = [
        { title: 'Best of feather', desc: 'All relevant suggested documents and background records must contain...', date: '11:30 am', color: '#f59e0b' },
        { title: 'Digital Marketing Tutorial', desc: 'The most relevant suggested documents and background records...', date: 'Yesterday', color: '#6366f1' },
    ];

    const today = new Date();
    const currentMonthName = today.toLocaleString('default', { month: 'long' });
    const currentYear = today.getFullYear();
    const currentDay = today.getDate();
    const daysInMonth = new Date(currentYear, today.getMonth() + 1, 0).getDate();
    const startDay = new Date(currentYear, today.getMonth(), 1).getDay();

    return (
        <DashboardLayout title="Dashboard">
            <div style={styles.container}>
                {/* Welcome Banner */}
                <div style={styles.banner}>
                    <div style={styles.bannerContent}>
                        <h2 style={styles.bannerTitle}>Hi, {user.name.split(' ')[1]}!</h2>
                        <p style={styles.bannerText}>
                            Ready to start your day with some great tasks?
                        </p>
                    </div>
                    <div style={styles.bannerImageContainer}>
                        <img
                            src="https://img.freepik.com/free-vector/modern-girl-working-laptop_114360-1248.jpg"
                            alt="Welcome"
                            style={styles.bannerImage}
                        />
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className="card" style={styles.statCard}>
                            <div style={{ ...styles.iconContainer, backgroundColor: `${stat.color}15`, color: stat.color }}>
                                <stat.icon size={20} />
                            </div>
                            <div>
                                <h3 style={styles.statValue}>{stat.value}</h3>
                                <p style={styles.statLabel}>{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={styles.mainGrid}>
                    {/* Tasks Section */}
                    <div style={styles.tasksSection}>
                        <div style={styles.cardHeader}>
                            <h3 style={styles.cardTitle}>Recent Tasks</h3>
                            <button className="btn btn-ghost" style={{ fontSize: '0.875rem' }}>View All</button>
                        </div>
                        <div style={styles.taskList}>
                            {tasks.map((task, i) => (
                                <div key={i} className="card" style={styles.taskCard}>
                                    <div style={{ ...styles.taskColor, backgroundColor: task.color }}></div>
                                    <div style={styles.taskInfo}>
                                        <h4 style={styles.taskTitle}>{task.title}</h4>
                                        <p style={styles.taskDesc}>{task.desc}</p>
                                        <span style={styles.taskDate}>{task.date}</span>
                                    </div>
                                    <div style={styles.taskActions}>
                                        <button style={styles.iconBtn}>✎</button>
                                        <button style={styles.iconBtn}>⋮</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Side Content */}
                    <div style={styles.sideContent}>
                        <div className="card" style={styles.miniCalendar}>
                            <div style={styles.cardHeader}>
                                <h3 style={styles.cardTitle}>{currentMonthName}, {currentYear}</h3>
                                <div style={styles.calendarNav}>
                                    <button style={styles.navBtn}>{'<'}</button>
                                    <button style={styles.navBtn}>{'>'}</button>
                                </div>
                            </div>
                            <div style={styles.calendarGrid}>
                                {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map(day => (
                                    <span key={day} style={styles.calendarDayHeader}>{day}</span>
                                ))}
                                {/* Empty spaces for start of month */}
                                {Array.from({ length: startDay }).map((_, i) => (
                                    <span key={`empty-${i}`} style={styles.calendarDate}></span>
                                ))}
                                {/* Days of month */}
                                {Array.from({ length: daysInMonth }).map((_, i) => {
                                    const dayNum = i + 1;
                                    const isToday = dayNum === currentDay;
                                    return (
                                        <span
                                            key={dayNum}
                                            style={{
                                                ...styles.calendarDate,
                                                backgroundColor: isToday ? 'var(--primary)' : 'transparent',
                                                color: isToday ? '#fff' : 'inherit',
                                                fontWeight: isToday ? '700' : '400'
                                            }}
                                        >
                                            {dayNum}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="card" style={styles.profileCard}>
                            <div style={styles.profileInfo}>
                                <img src={user.avatar} alt="Profile" style={styles.profileAvatar} />
                                <h3 style={styles.profileName}>{user.name}</h3>
                                <p style={styles.profileDesignation}>{user.designation}</p>
                            </div>
                            <div style={styles.profileStats}>
                                <div style={styles.profileStatItem}>
                                    <span style={styles.profileStatLabel}>Company</span>
                                    <span style={styles.profileStatValue}>Tecnoprism Pvt. Ltd.</span>
                                </div>
                                <div style={styles.profileStatItem}>
                                    <span style={styles.profileStatLabel}>Joining Date</span>
                                    <span style={styles.profileStatValue}>05/04/2018</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    banner: {
        background: '#f1f0ff',
        borderRadius: '24px',
        padding: '2.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#1e293b',
        overflow: 'hidden',
        position: 'relative',
        border: '1px solid #e2e8f0',
    },
    bannerContent: {
        flex: 1,
        zIndex: 2,
    },
    bannerTitle: {
        fontSize: '2.5rem',
        fontWeight: '800',
        marginBottom: '0.5rem',
        color: '#1e293b',
    },
    bannerText: {
        fontSize: '1.125rem',
        opacity: 0.8,
        color: '#475569',
    },
    bannerImageContainer: {
        width: '180px',
        zIndex: 1,
    },
    bannerImage: {
        width: '100%',
        height: 'auto',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.5rem',
    },
    statCard: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1.25rem',
    },
    iconContainer: {
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    statLabel: {
        fontSize: '0.75rem',
        color: 'var(--muted-foreground)',
        fontWeight: '600',
    },
    statValue: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: '#0f172a',
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '2rem',
    },
    tasksSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    taskList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    taskCard: {
        padding: '1.25rem',
        display: 'flex',
        gap: '1.25rem',
        position: 'relative',
        overflow: 'hidden',
        alignItems: 'flex-start',
    },
    taskColor: {
        width: '4px',
        height: '100%',
        position: 'absolute',
        left: 0,
        top: 0,
    },
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        fontSize: '1rem',
        fontWeight: '700',
        marginBottom: '0.25rem',
    },
    taskDesc: {
        fontSize: '0.825rem',
        color: '#64748b',
        lineHeight: '1.5',
        marginBottom: '0.5rem',
    },
    taskDate: {
        fontSize: '0.75rem',
        fontWeight: '600',
        color: '#94a3b8',
    },
    taskActions: {
        display: 'flex',
        gap: '0.5rem',
    },
    iconBtn: {
        width: '32px',
        height: '32px',
        border: 'none',
        backgroundColor: 'transparent',
        color: '#94a3b8',
        cursor: 'pointer',
        fontSize: '18px',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: '1.125rem',
        fontWeight: '700',
        color: '#1e293b',
    },
    sideContent: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    miniCalendar: {
        padding: '1.5rem',
    },
    calendarNav: {
        display: 'flex',
        gap: '0.5rem',
    },
    navBtn: {
        width: '24px',
        height: '24px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: 'var(--muted)',
        color: 'var(--primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        fontSize: '12px',
    },
    calendarGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: '0.5rem',
        marginTop: '1.5rem',
        textAlign: 'center',
    },
    calendarDayHeader: {
        fontSize: '0.625rem',
        fontWeight: '700',
        color: 'var(--muted-foreground)',
    },
    calendarDate: {
        aspectRatio: '1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.75rem',
        borderRadius: '50%',
        cursor: 'pointer',
    },
    profileCard: {
        padding: '1.5rem',
        textAlign: 'center',
    },
    profileInfo: {
        marginBottom: '1.5rem',
    },
    profileAvatar: {
        width: '70px',
        height: '70px',
        borderRadius: '20px',
        marginBottom: '0.75rem',
        objectFit: 'cover',
    },
    profileName: {
        fontSize: '1.125rem',
        fontWeight: '700',
    },
    profileDesignation: {
        fontSize: '0.825rem',
        color: 'var(--muted-foreground)',
    },
    profileStats: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        textAlign: 'left',
        paddingTop: '1rem',
        borderTop: '1px solid var(--border)',
    },
    profileStatItem: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    profileStatLabel: {
        fontSize: '0.825rem',
        color: 'var(--muted-foreground)',
    },
    profileStatValue: {
        fontSize: '0.825rem',
        fontWeight: '600',
    }
};

export default Dashboard;
