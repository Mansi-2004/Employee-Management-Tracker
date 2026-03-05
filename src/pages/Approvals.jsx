import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Check, X, MessageSquare, User, Calendar, Clock } from 'lucide-react';
import { mockLeaves, mockTimesheets } from '../data/mockData';
import { toast, Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Approvals = () => {
    const { checkPermission, leaves, timesheets, updateLeaveStatus, updateTimesheetStatus } = useAuth();
    const [activeTab, setActiveTab] = useState('leaves');

    if (!checkPermission('teamlead')) {
        return (
            <DashboardLayout title="Access Denied">
                <div style={styles.empty}>You do not have permission to view this page.</div>
            </DashboardLayout>
        );
    }

    const pendingLeaves = leaves.filter(l => l.status === 'pending');
    const pendingTimesheets = timesheets.filter(t => t.status === 'pending');

    const handleAction = (type, id, action) => {
        if (type === 'leave') {
            updateLeaveStatus(id, action === 'approve' ? 'approved' : 'rejected', 'Decision made by supervisor.');
        } else {
            updateTimesheetStatus(id, action === 'approve' ? 'approved' : 'rejected');
        }
        toast.success(`${type === 'leave' ? 'Leave' : 'Timesheet'} ${action}ed successfully!`);
    };

    return (
        <DashboardLayout title="Manager Approvals">
            <Toaster position="top-right" />
            <div style={styles.container}>
                <div style={styles.tabHeader}>
                    <button
                        style={{ ...styles.tabBtn, borderBottom: activeTab === 'leaves' ? '3px solid var(--primary)' : '3px solid transparent', color: activeTab === 'leaves' ? 'var(--primary)' : 'var(--muted-foreground)' }}
                        onClick={() => setActiveTab('leaves')}
                    >
                        Leave Requests ({pendingLeaves.length})
                    </button>
                    <button
                        style={{ ...styles.tabBtn, borderBottom: activeTab === 'timesheets' ? '3px solid var(--primary)' : '3px solid transparent', color: activeTab === 'timesheets' ? 'var(--primary)' : 'var(--muted-foreground)' }}
                        onClick={() => setActiveTab('timesheets')}
                    >
                        Timesheet Submissions ({pendingTimesheets.length})
                    </button>
                </div>

                <div style={styles.content}>
                    {activeTab === 'leaves' ? (
                        <div style={styles.list}>
                            {pendingLeaves.map(leave => (
                                <div key={leave.id} className="card" style={styles.approvalCard}>
                                    <div style={styles.cardInfo}>
                                        <div style={styles.employeeInfo}>
                                            <div style={styles.avatarPlaceholder}>
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <h4 style={styles.employeeName}>{leave.employeeName}</h4>
                                                <p style={styles.appliedDate}>Applied on {leave.appliedDate}</p>
                                            </div>
                                        </div>
                                        <div style={styles.requestDetails}>
                                            <div style={styles.detailItem}>
                                                <Calendar size={16} />
                                                <span>{leave.type}: <strong>{leave.startDate} to {leave.endDate}</strong> ({leave.days} days)</span>
                                            </div>
                                            <div style={styles.detailItem}>
                                                <MessageSquare size={16} />
                                                <span style={styles.reasonText}>"{leave.reason}"</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={styles.cardActions}>
                                        <button style={styles.rejectBtn} onClick={() => handleAction('leave', leave.id, 'reject')}>
                                            <X size={18} />
                                            Reject
                                        </button>
                                        <button style={styles.approveBtn} onClick={() => handleAction('leave', leave.id, 'approve')}>
                                            <Check size={18} />
                                            Approve
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {pendingLeaves.length === 0 && <div style={styles.empty}>No pending leave requests.</div>}
                        </div>
                    ) : (
                        <div style={styles.list}>
                            {pendingTimesheets.map(ts => (
                                <div key={ts.id} className="card" style={styles.approvalCard}>
                                    <div style={styles.cardInfo}>
                                        <div style={styles.employeeInfo}>
                                            <div style={styles.avatarPlaceholder}>
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <h4 style={styles.employeeName}>{ts.employeeName}</h4>
                                                <p style={styles.appliedDate}>Submitted for {ts.date}</p>
                                            </div>
                                        </div>
                                        <div style={styles.requestDetails}>
                                            <div style={styles.detailItem}>
                                                <Clock size={16} />
                                                <span>{ts.project}: <strong>{ts.hours} hours</strong></span>
                                            </div>
                                            <div style={styles.detailItem}>
                                                <MessageSquare size={16} />
                                                <span style={styles.reasonText}>{ts.task}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={styles.cardActions}>
                                        <button style={styles.rejectBtn} onClick={() => handleAction('ts', ts.id, 'reject')}>
                                            <X size={18} />
                                            Reject
                                        </button>
                                        <button style={styles.approveBtn} onClick={() => handleAction('ts', ts.id, 'approve')}>
                                            <Check size={18} />
                                            Approve
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {pendingTimesheets.length === 0 && <div style={styles.empty}>No pending timesheet submissions.</div>}
                        </div>
                    )}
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
    tabHeader: {
        display: 'flex',
        gap: '2rem',
        borderBottom: '1px solid var(--border)',
    },
    tabBtn: {
        padding: '1rem 0.5rem',
        backgroundColor: 'transparent',
        border: 'none',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
    },
    approvalCard: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 2rem',
    },
    cardInfo: {
        display: 'flex',
        gap: '4rem',
        flex: 1,
    },
    employeeInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        minWidth: '200px',
    },
    avatarPlaceholder: {
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        backgroundColor: '#eff6ff',
        color: 'var(--primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    employeeName: {
        fontSize: '1rem',
        fontWeight: '700',
    },
    appliedDate: {
        fontSize: '0.75rem',
        color: 'var(--muted-foreground)',
    },
    requestDetails: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    detailItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontSize: '0.875rem',
        color: 'var(--card-foreground)',
    },
    reasonText: {
        color: 'var(--muted-foreground)',
        fontStyle: 'italic',
    },
    cardActions: {
        display: 'flex',
        gap: '1rem',
    },
    approveBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.625rem 1.25rem',
        borderRadius: '10px',
        backgroundColor: 'var(--success)',
        color: '#fff',
        border: 'none',
        fontWeight: '600',
        cursor: 'pointer',
    },
    rejectBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.625rem 1.25rem',
        borderRadius: '10px',
        backgroundColor: 'transparent',
        color: 'var(--destructive)',
        border: '1px solid var(--destructive)',
        fontWeight: '600',
        cursor: 'pointer',
    },
    empty: {
        padding: '4rem',
        textAlign: 'center',
        color: 'var(--muted-foreground)',
        fontSize: '1.125rem',
    }
};

export default Approvals;
