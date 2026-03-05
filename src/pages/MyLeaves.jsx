import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Search, Filter, Eye, XCircle, Download, MoreHorizontal } from 'lucide-react';
import { mockLeaves } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const MyLeaves = () => {
    const { user, checkPermission, leaves } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const filteredLeaves = leaves.filter(leave => {
        // If employee/lead/manager, usually only show their own leaves in "My Leaves"
        // For demonstration, we allow Admin to see all here.
        const isOwner = checkPermission('admin') ? true : leave.employeeName === user.name;

        const matchesSearch = leave.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            leave.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || leave.status.toLowerCase() === statusFilter.toLowerCase();

        return isOwner && matchesSearch && matchesStatus;
    });

    const getStatusBadge = (status) => {
        const statusLower = status.toLowerCase();
        return <span className={`badge badge-${statusLower}`}>{status}</span>;
    };

    return (
        <DashboardLayout title="My Leaves">
            <div className="card" style={styles.container}>
                <div style={styles.tableHeader}>
                    <div style={styles.searchWrapper}>
                        <Search size={18} style={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search by ID or Leave Type..."
                            style={styles.searchInput}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div style={styles.filters}>
                        <div style={styles.filterGroup}>
                            <Filter size={18} color="var(--muted-foreground)" />
                            <select
                                style={styles.filterSelect}
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option>All</option>
                                <option>Pending</option>
                                <option>Approved</option>
                                <option>Rejected</option>
                            </select>
                        </div>
                        <button className="btn btn-ghost" style={styles.exportBtn}>
                            <Download size={18} />
                            <span>Export</span>
                        </button>
                    </div>
                </div>

                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableRow}>
                                <th style={styles.tableHeaderCell}>Leave ID</th>
                                <th style={styles.tableHeaderCell}>Leave Type</th>
                                <th style={styles.tableHeaderCell}>Applied Date</th>
                                <th style={styles.tableHeaderCell}>Dates</th>
                                <th style={styles.tableHeaderCell}>Days</th>
                                <th style={styles.tableHeaderCell}>Status</th>
                                <th style={styles.tableHeaderCell}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLeaves.map((leave) => (
                                <tr key={leave.id} style={styles.tableRow}>
                                    <td style={styles.tableCell}>
                                        <span style={styles.leaveId}>{leave.id}</span>
                                    </td>
                                    <td style={styles.tableCell}>
                                        <div style={styles.leaveTypeInfo}>
                                            <span style={styles.typeName}>{leave.type}</span>
                                            <span style={styles.reasonText}>{leave.reason}</span>
                                        </div>
                                    </td>
                                    <td style={styles.tableCell}>{leave.appliedDate}</td>
                                    <td style={styles.tableCell}>
                                        <div style={styles.dateRange}>
                                            <span>{leave.startDate}</span>
                                            <span style={styles.dateDivider}>to</span>
                                            <span>{leave.endDate}</span>
                                        </div>
                                    </td>
                                    <td style={styles.tableCell}>
                                        <span style={styles.daysCount}>{leave.days} Days</span>
                                    </td>
                                    <td style={styles.tableCell}>
                                        {getStatusBadge(leave.status)}
                                    </td>
                                    <td style={styles.tableCell}>
                                        <div style={styles.actionButtons}>
                                            <button style={styles.actionBtn} title="View Details"><Eye size={16} /></button>
                                            {leave.status === 'pending' && (
                                                <button style={{ ...styles.actionBtn, color: 'var(--destructive)' }} title="Cancel Leave">
                                                    <XCircle size={16} />
                                                </button>
                                            )}
                                            <button style={styles.actionBtn}><MoreHorizontal size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredLeaves.length === 0 && (
                        <div style={styles.emptyState}>
                            <p>No leave requests found matching your criteria.</p>
                        </div>
                    )}
                </div>

                <div style={styles.pagination}>
                    <p style={styles.paginationInfo}>Showing 1 to {filteredLeaves.length} of {filteredLeaves.length} entries</p>
                    <div style={styles.paginationBtns}>
                        <button style={styles.pageBtn} disabled>{'<'}</button>
                        <button style={{ ...styles.pageBtn, backgroundColor: 'var(--primary)', color: '#fff' }}>1</button>
                        <button style={styles.pageBtn} disabled>{'>'}</button>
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
    tableHeader: {
        padding: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border)',
        flexWrap: 'wrap',
        gap: '1rem',
    },
    searchWrapper: {
        position: 'relative',
        flex: 1,
        maxWidth: '400px',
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
    filters: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
    },
    filterGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 0.75rem',
        borderRadius: '10px',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--muted)',
    },
    filterSelect: {
        border: 'none',
        backgroundColor: 'transparent',
        fontSize: '0.875rem',
        outline: 'none',
        cursor: 'pointer',
        color: 'var(--card-foreground)',
        fontWeight: '500',
    },
    exportBtn: {
        fontSize: '0.875rem',
        border: '1px solid var(--border)',
    },
    tableWrapper: {
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    tableRow: {
        borderBottom: '1px solid var(--border)',
    },
    tableHeaderCell: {
        padding: '1rem 1.5rem',
        fontSize: '0.75rem',
        fontWeight: '700',
        color: 'var(--muted-foreground)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        backgroundColor: '#fafafa',
    },
    tableCell: {
        padding: '1.25rem 1.5rem',
        fontSize: '0.875rem',
        verticalAlign: 'middle',
    },
    leaveId: {
        fontWeight: '600',
        color: 'var(--primary)',
    },
    leaveTypeInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    typeName: {
        fontWeight: '600',
        color: 'var(--foreground)',
    },
    reasonText: {
        fontSize: '0.75rem',
        color: 'var(--muted-foreground)',
        marginTop: '2px',
    },
    dateRange: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        whiteSpace: 'nowrap',
    },
    dateDivider: {
        color: 'var(--muted-foreground)',
        fontSize: '0.75rem',
    },
    daysCount: {
        fontWeight: '600',
        color: 'var(--card-foreground)',
    },
    actionButtons: {
        display: 'flex',
        gap: '0.5rem',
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
        transition: 'all 0.2s',
    },
    emptyState: {
        padding: '4rem 2rem',
        textAlign: 'center',
        color: 'var(--muted-foreground)',
    },
    pagination: {
        padding: '1.25rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    paginationInfo: {
        fontSize: '0.825rem',
        color: 'var(--muted-foreground)',
    },
    paginationBtns: {
        display: 'flex',
        gap: '0.5rem',
    },
    pageBtn: {
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        backgroundColor: '#fff',
        fontSize: '0.875rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    }
};

export default MyLeaves;
