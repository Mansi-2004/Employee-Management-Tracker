import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Search, Download, FileText, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TimesheetHistory = () => {
    const { user, checkPermission, timesheets } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTimesheets = timesheets.filter(ts => {
        const isOwner = checkPermission('admin') ? true : ts.employeeName === user.name;
        const matchesSearch = ts.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ts.task.toLowerCase().includes(searchTerm.toLowerCase());
        return isOwner && matchesSearch;
    });

    const totalApproved = filteredTimesheets
        .filter(ts => ts.status === 'approved')
        .reduce((acc, curr) => acc + parseFloat(curr.hours || 0), 0);

    const totalPending = filteredTimesheets
        .filter(ts => ts.status === 'pending')
        .reduce((acc, curr) => acc + parseFloat(curr.hours || 0), 0);


    const getStatusBadge = (status) => {
        const statusLower = status.toLowerCase();
        return <span className={`badge badge-${statusLower}`}>{status}</span>;
    };

    return (
        <DashboardLayout title="Timesheet History">
            <div className="card" style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.searchWrapper}>
                        <Search size={18} style={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search by project or task..."
                            style={styles.searchInput}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-ghost" style={styles.exportBtn}>
                        <Download size={18} />
                        <span>Export Report</span>
                    </button>
                </div>

                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Date</th>
                                <th style={styles.th}>Project</th>
                                <th style={styles.th}>Task Details</th>
                                <th style={styles.th}>Hours</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTimesheets.map((ts) => (
                                <tr key={ts.id}>
                                    <td style={styles.td}>{ts.date}</td>
                                    <td style={styles.td}>
                                        <span style={styles.projectName}>{ts.project}</span>
                                    </td>
                                    <td style={styles.td}>
                                        <p style={styles.taskText}>{ts.task}</p>
                                    </td>
                                    <td style={styles.td}>
                                        <span style={styles.hoursText}>{ts.hours} hrs</span>
                                    </td>
                                    <td style={styles.td}>
                                        {getStatusBadge(ts.status)}
                                    </td>
                                    <td style={styles.td}>
                                        <button style={styles.actionBtn} title="View Log"><FileText size={16} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredTimesheets.length === 0 && (
                        <div style={styles.emptyState}>No records found.</div>
                    )}
                </div>

                <div style={styles.statsSummary}>
                    <div style={styles.summaryItem}>
                        <div style={{ ...styles.iconBox, backgroundColor: '#d1fae5', color: '#065f46' }}>
                            <CheckCircle size={20} />
                        </div>
                        <div>
                            <p style={styles.summaryLabel}>Total Approved</p>
                            <h4 style={styles.summaryValue}>{totalApproved} hrs</h4>
                        </div>
                    </div>
                    <div style={styles.summaryItem}>
                        <div style={{ ...styles.iconBox, backgroundColor: '#fef3c7', color: '#92400e' }}>
                            <Clock size={20} />
                        </div>
                        <div>
                            <p style={styles.summaryLabel}>Total Pending</p>
                            <h4 style={styles.summaryValue}>{totalPending} hrs</h4>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

const styles = {
    container: {
        padding: '0',
        overflow: 'hidden',
    },
    header: {
        padding: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border)',
    },
    searchWrapper: {
        position: 'relative',
        maxWidth: '400px',
        flex: 1,
    },
    searchIcon: {
        position: 'absolute',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--muted-foreground)',
    },
    searchInput: {
        width: '100%',
        padding: '0.625rem 1rem 0.625rem 2.5rem',
        borderRadius: '10px',
        border: '1px solid var(--border)',
        fontSize: '0.875rem',
        outline: 'none',
    },
    exportBtn: {
        border: '1px solid var(--border)',
        fontSize: '0.875rem',
    },
    tableWrapper: {
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    th: {
        padding: '1rem 1.5rem',
        backgroundColor: '#fafafa',
        fontSize: '0.75rem',
        fontWeight: '700',
        color: 'var(--muted-foreground)',
        textTransform: 'uppercase',
        borderBottom: '1px solid var(--border)',
    },
    td: {
        padding: '1.25rem 1.5rem',
        fontSize: '0.875rem',
        borderBottom: '1px solid var(--border)',
    },
    projectName: {
        fontWeight: '600',
        color: 'var(--foreground)',
    },
    taskText: {
        color: 'var(--muted-foreground)',
        maxWidth: '300px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },
    hoursText: {
        fontWeight: '600',
        color: 'var(--card-foreground)',
    },
    actionBtn: {
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        backgroundColor: '#fff',
        color: 'var(--muted-foreground)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
    },
    emptyState: {
        padding: '3rem',
        textAlign: 'center',
        color: 'var(--muted-foreground)',
    },
    statsSummary: {
        padding: '1.5rem',
        backgroundColor: '#f8fafc',
        display: 'flex',
        gap: '3rem',
        borderTop: '1px solid var(--border)',
    },
    summaryItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    iconBox: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    summaryLabel: {
        fontSize: '0.75rem',
        color: 'var(--muted-foreground)',
        marginBottom: '2px',
    },
    summaryValue: {
        fontSize: '1rem',
        fontWeight: '700',
        color: 'var(--foreground)',
    }
};

export default TimesheetHistory;
