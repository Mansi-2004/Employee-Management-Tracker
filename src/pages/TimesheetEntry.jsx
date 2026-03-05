import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Clock, Plus, Trash2, Send, Save, Info } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const TimesheetEntry = () => {
    const { addTimesheet } = useAuth();
    const [entries, setEntries] = useState([
        { id: 1, date: new Date().toISOString().split('T')[0], project: 'E-HRM Project', task: 'Developing timesheet UI', hours: 4 },
    ]);

    const addRow = () => {
        setEntries([
            ...entries,
            { id: Date.now(), date: new Date().toISOString().split('T')[0], project: '', task: '', hours: 0 }
        ]);
    };

    const removeRow = (id) => {
        if (entries.length > 1) {
            setEntries(entries.filter(e => e.id !== id));
        }
    };

    const updateEntry = (id, field, value) => {
        setEntries(entries.map(e => e.id === id ? { ...e, [field]: value } : e));
    };

    const totalHours = entries.reduce((acc, curr) => acc + parseFloat(curr.hours || 0), 0);

    const handleSubmit = () => {
        if (totalHours === 0) {
            toast.error('Please add some hours before submitting');
            return;
        }

        // Add all valid entries to global store
        let validEntries = 0;
        entries.forEach(entry => {
            if (entry.project && entry.task && parseFloat(entry.hours) > 0) {
                addTimesheet(entry);
                validEntries++;
            }
        });

        if (validEntries > 0) {
            toast.success('Timesheet submitted for approval!');
            setEntries([{ id: Date.now(), date: new Date().toISOString().split('T')[0], project: '', task: '', hours: 0 }]);
        } else {
            toast.error('Please fill in project and task details.');
        }
    };

    return (
        <DashboardLayout title="Timesheet Entry">
            <Toaster position="top-right" />
            <div style={styles.container}>
                <div className="card" style={styles.mainCard}>
                    <div style={styles.cardHeader}>
                        <div style={styles.headerInfo}>
                            <h3 style={styles.cardTitle}>Daily Task Logging</h3>
                            <p style={styles.cardSubtitle}>Log your work hours for today: <strong>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong></p>
                        </div>
                        <div style={styles.totalBadge}>
                            <Clock size={18} />
                            <span>Total: <strong>{totalHours} hrs</strong></span>
                        </div>
                    </div>

                    <div style={styles.tableWrapper}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>Project</th>
                                    <th style={styles.th}>Task Description</th>
                                    <th style={{ ...styles.th, width: '120px' }}>Hours</th>
                                    <th style={{ ...styles.th, width: '80px' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map((entry) => (
                                    <tr key={entry.id}>
                                        <td style={styles.td}>
                                            <select
                                                style={styles.select}
                                                value={entry.project}
                                                onChange={(e) => updateEntry(entry.id, 'project', e.target.value)}
                                            >
                                                <option value="">Select Project</option>
                                                <option>E-HRM Project</option>
                                                <option>Internal Dashboard</option>
                                                <option>App Mobile Dev</option>
                                                <option>QA Testing</option>
                                            </select>
                                        </td>
                                        <td style={styles.td}>
                                            <input
                                                type="text"
                                                style={styles.input}
                                                placeholder="What did you work on?"
                                                value={entry.task}
                                                onChange={(e) => updateEntry(entry.id, 'task', e.target.value)}
                                            />
                                        </td>
                                        <td style={styles.td}>
                                            <input
                                                type="number"
                                                style={styles.input}
                                                min="0"
                                                max="24"
                                                step="0.5"
                                                value={entry.hours}
                                                onChange={(e) => updateEntry(entry.id, 'hours', e.target.value)}
                                            />
                                        </td>
                                        <td style={styles.td}>
                                            <button
                                                style={styles.deleteBtn}
                                                onClick={() => removeRow(entry.id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div style={styles.footer}>
                        <button onClick={addRow} className="btn btn-ghost" style={styles.addBtn}>
                            <Plus size={18} />
                            <span>Add Another Task</span>
                        </button>
                        <div style={styles.actions}>
                            <button className="btn btn-ghost" style={styles.saveBtn}>
                                <Save size={18} />
                                <span>Save as Draft</span>
                            </button>
                            <button onClick={handleSubmit} className="btn btn-primary" style={styles.submitBtn}>
                                <Send size={18} />
                                <span>Submit Timesheet</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="card" style={styles.infoCard}>
                    <div style={styles.infoHeader}>
                        <Info size={20} color="var(--primary)" />
                        <h3 style={styles.infoTitle}>Guidelines</h3>
                    </div>
                    <ul style={styles.infoList}>
                        <li>Log hours daily to avoid month-end rushes.</li>
                        <li>Minimum 8 hours per day is expected.</li>
                        <li>Mention project codes clearly in descriptions.</li>
                        <li>Submission deadline is every Friday by 6 PM.</li>
                    </ul>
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
    mainCard: {
        padding: '2rem',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '2rem',
    },
    cardTitle: {
        fontSize: '1.25rem',
        fontWeight: '700',
        marginBottom: '0.25rem',
    },
    cardSubtitle: {
        fontSize: '0.875rem',
        color: 'var(--muted-foreground)',
    },
    totalBadge: {
        backgroundColor: '#f0f4ff',
        color: 'var(--primary)',
        padding: '0.75rem 1.25rem',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontSize: '0.925rem',
        fontWeight: '500',
        border: '1px solid #e0e7ff',
    },
    tableWrapper: {
        marginBottom: '1.5rem',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    th: {
        padding: '1rem',
        backgroundColor: '#fafafa',
        textAlign: 'left',
        fontSize: '0.75rem',
        fontWeight: '700',
        color: 'var(--muted-foreground)',
        textTransform: 'uppercase',
        borderBottom: '1px solid var(--border)',
    },
    td: {
        padding: '1rem',
        borderBottom: '1px solid var(--border)',
    },
    select: {
        width: '100%',
        padding: '0.625rem',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        outline: 'none',
        fontSize: '0.875rem',
    },
    input: {
        width: '100%',
        padding: '0.625rem',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        outline: 'none',
        fontSize: '0.875rem',
    },
    deleteBtn: {
        backgroundColor: 'transparent',
        border: 'none',
        color: 'var(--destructive)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0.7,
        transition: 'opacity 0.2s',
        width: '100%',
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addBtn: {
        color: 'var(--primary)',
        fontWeight: '600',
    },
    actions: {
        display: 'flex',
        gap: '1rem',
    },
    saveBtn: {
        border: '1px solid var(--border)',
    },
    submitBtn: {
        padding: '0.625rem 1.5rem',
    },
    infoCard: {
        padding: '1.5rem',
        backgroundColor: '#eff6ff',
        border: '1px solid #dbeafe',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    infoHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
    },
    infoTitle: {
        fontSize: '1rem',
        fontWeight: '700',
        color: '#1e40af',
    },
    infoList: {
        fontSize: '0.875rem',
        color: '#1e40af',
        paddingLeft: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    }
};

export default TimesheetEntry;
