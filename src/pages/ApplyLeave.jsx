import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Calendar, FileText, Paperclip, AlertCircle, Info } from 'lucide-react';
import { differenceInBusinessDays, format, isWeekend, addDays } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { toast, Toaster } from 'react-hot-toast';


const ApplyLeave = () => {
    const { leaves, balances, addLeave, holidays } = useAuth();
    const [formData, setFormData] = useState({
        leaveType: 'Annual Leave',
        startDate: '',
        endDate: '',
        halfDay: false,
        reason: '',
        attachment: null
    });

    const [calculatedDays, setCalculatedDays] = useState(0);

    const isHoliday = (date) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        return holidays.some(h => h.date === dateStr);
    };

    useEffect(() => {
        if (formData.startDate && (formData.endDate || formData.halfDay)) {
            const start = new Date(formData.startDate);
            const end = formData.halfDay ? start : new Date(formData.endDate);

            if (end >= start) {
                let days = 0;
                let current = start;
                while (current <= end) {
                    if (!isWeekend(current) && !isHoliday(current)) {
                        days++;
                    }
                    current = addDays(current, 1);
                }

                if (formData.halfDay && days > 0) {
                    days = 0.5;
                }

                setCalculatedDays(days);
            } else {
                setCalculatedDays(0);
            }
        }
    }, [formData.startDate, formData.endDate, formData.halfDay, holidays]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (calculatedDays <= 0) {
            toast.error('Please select valid working dates.');
            return;
        }

        const typeKey = formData.leaveType.split(' ')[0].toLowerCase();
        const currentBalance = balances[typeKey];

        if (currentBalance && (currentBalance.total - currentBalance.used - currentBalance.pending) < calculatedDays) {
            toast.error(`Insufficient ${formData.leaveType} balance!`);
            return;
        }

        const success = addLeave({
            type: formData.leaveType,
            startDate: formData.startDate,
            endDate: formData.halfDay ? formData.startDate : formData.endDate,
            days: calculatedDays,
            reason: formData.reason,
            halfDay: formData.halfDay
        });

        if (success) {
            toast.success('Leave application submitted successfully!');
            setFormData({
                leaveType: 'Annual Leave',
                startDate: '',
                endDate: '',
                halfDay: false,
                reason: '',
                attachment: null
            });
        }
    };

    return (
        <DashboardLayout title="Apply Leave">
            <Toaster position="top-right" />
            <div style={styles.container}>
                <div className="card" style={styles.formCard}>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.grid}>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Leave Type</label>
                                <select
                                    style={styles.select}
                                    value={formData.leaveType}
                                    onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
                                    required
                                >
                                    <option>Annual Leave</option>
                                    <option>Sick Leave</option>
                                    <option>Casual Leave</option>
                                    <option>Maternity Leave</option>
                                    <option>Paternity Leave</option>
                                </select>
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>Half Day Option</label>
                                <div style={styles.checkboxContainer}>
                                    <input
                                        type="checkbox"
                                        id="halfDay"
                                        checked={formData.halfDay}
                                        onChange={(e) => setFormData({ ...formData, halfDay: e.target.checked })}
                                        style={styles.checkbox}
                                    />
                                    <label htmlFor="halfDay" style={styles.checkboxLabel}>Apply for half day</label>
                                </div>
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>Start Date</label>
                                <div style={styles.inputIconWrapper}>
                                    <Calendar size={18} style={styles.inputIcon} />
                                    <input
                                        type="date"
                                        style={styles.input}
                                        value={formData.startDate}
                                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>End Date</label>
                                <div style={styles.inputIconWrapper}>
                                    <Calendar size={18} style={styles.inputIcon} />
                                    <input
                                        type="date"
                                        style={styles.input}
                                        value={formData.endDate}
                                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                        disabled={formData.halfDay}
                                        required={!formData.halfDay}
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Reason</label>
                            <div style={styles.inputIconWrapper}>
                                <FileText size={18} style={{ ...styles.inputIcon, top: '12px' }} />
                                <textarea
                                    rows="4"
                                    style={{ ...styles.input, paddingLeft: '2.5rem' }}
                                    placeholder="Tell us why you are taking leave..."
                                    value={formData.reason}
                                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                    required
                                ></textarea>
                            </div>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Attachment (Optional)</label>
                            <div style={styles.fileUpload}>
                                <Paperclip size={20} />
                                <span>Upload Document (Doctor's Note, Event Invite etc.)</span>
                                <input type="file" style={styles.fileInput} />
                            </div>
                        </div>

                        <div style={styles.summaryCard}>
                            <div style={styles.summaryItem}>
                                <Info size={18} color="var(--primary)" />
                                <span style={styles.summaryText}>
                                    Total requested days: <strong>{calculatedDays} days</strong>
                                </span>
                            </div>
                            <p style={styles.helperText}>* Weekends and company holidays are automatically excluded.</p>
                        </div>

                        <div style={styles.actions}>
                            <button type="button" className="btn btn-ghost">Cancel</button>
                            <button type="submit" className="btn btn-primary" style={styles.submitBtn}>Submit Request</button>
                        </div>
                    </form>
                </div>

                <div style={styles.infoContent}>
                    <div className="card" style={styles.balanceCard}>
                        <h3 style={styles.cardTitle}>Leave Balances</h3>
                        <div style={styles.balanceList}>
                            <div style={styles.balanceItem}>
                                <span>Annual</span>
                                <strong>{balances.annual.total - balances.annual.used - balances.annual.pending} / {balances.annual.total}</strong>
                            </div>
                            <div style={styles.progressBar}>
                                <div style={{
                                    ...styles.progress,
                                    width: `${((balances.annual.total - balances.annual.used - balances.annual.pending) / balances.annual.total) * 100}%`,
                                    backgroundColor: 'var(--primary)'
                                }}></div>
                            </div>

                            <div style={styles.balanceItem}>
                                <span>Sick</span>
                                <strong>{balances.sick.total - balances.sick.used - balances.sick.pending} / {balances.sick.total}</strong>
                            </div>
                            <div style={styles.progressBar}>
                                <div style={{
                                    ...styles.progress,
                                    width: `${((balances.sick.total - balances.sick.used - balances.sick.pending) / balances.sick.total) * 100}%`,
                                    backgroundColor: '#10b981'
                                }}></div>
                            </div>

                            <div style={styles.balanceItem}>
                                <span>Casual</span>
                                <strong>{balances.casual.total - balances.casual.used - balances.casual.pending} / {balances.casual.total}</strong>
                            </div>
                            <div style={styles.progressBar}>
                                <div style={{
                                    ...styles.progress,
                                    width: `${((balances.casual.total - balances.casual.used - balances.casual.pending) / balances.casual.total) * 100}%`,
                                    backgroundColor: '#f59e0b'
                                }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="card" style={styles.noticeCard}>
                        <div style={styles.noticeHeader}>
                            <AlertCircle size={20} color="#f59e0b" />
                            <h3 style={styles.noticeTitle}>Leave Policy</h3>
                        </div>
                        <ul style={styles.noticeList}>
                            <li>Apply at least 2 days in advance for annual leaves.</li>
                            <li>Medical certificates are required for sick leave {'>'} 2 days.</li>
                            <li>Carry forward of max 5 leaves allowed per year.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

const styles = {
    container: {
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '2rem',
    },
    formCard: {
        padding: '2rem',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1.5rem',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: 'var(--card-foreground)',
    },
    inputIconWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '12px',
        color: 'var(--muted-foreground)',
    },
    input: {
        width: '100%',
        padding: '0.75rem 1rem 0.75rem 2.5rem',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        fontSize: '0.925rem',
        outline: 'none',
        transition: 'all 0.2s',
    },
    select: {
        width: '100%',
        padding: '0.75rem 1rem',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        fontSize: '0.925rem',
        outline: 'none',
        backgroundColor: '#fff',
    },
    checkboxContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        height: '45px',
    },
    checkbox: {
        width: '18px',
        height: '18px',
        accentColor: 'var(--primary)',
    },
    checkboxLabel: {
        fontSize: '0.925rem',
        color: 'var(--muted-foreground)',
    },
    fileUpload: {
        border: '2px dashed var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--muted-foreground)',
        fontSize: '0.875rem',
        position: 'relative',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    fileInput: {
        position: 'absolute',
        inset: 0,
        opacity: 0,
        cursor: 'pointer',
    },
    summaryCard: {
        backgroundColor: 'var(--muted)',
        borderRadius: '12px',
        padding: '1.25rem',
    },
    summaryItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '0.5rem',
    },
    summaryText: {
        fontSize: '1rem',
        color: 'var(--foreground)',
    },
    helperText: {
        fontSize: '0.75rem',
        color: 'var(--muted-foreground)',
        fontStyle: 'italic',
    },
    actions: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '1rem',
        marginTop: '1rem',
    },
    submitBtn: {
        padding: '0.75rem 2rem',
    },
    infoContent: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    balanceCard: {
        padding: '1.5rem',
    },
    cardTitle: {
        fontSize: '1rem',
        fontWeight: '700',
        marginBottom: '1.5rem',
    },
    balanceList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    balanceItem: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.875rem',
    },
    progressBar: {
        height: '6px',
        backgroundColor: 'var(--muted)',
        borderRadius: '10px',
        marginBottom: '0.5rem',
        overflow: 'hidden',
    },
    progress: {
        height: '100%',
        borderRadius: '10px',
    },
    noticeCard: {
        padding: '1.5rem',
        backgroundColor: '#fffbeb',
        border: '1px solid #fde68a',
    },
    noticeHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1rem',
    },
    noticeTitle: {
        fontSize: '1rem',
        fontWeight: '700',
        color: '#92400e',
    },
    noticeList: {
        fontSize: '0.875rem',
        color: '#92400e',
        paddingLeft: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    }
};

export default ApplyLeave;
