import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    isSameMonth,
    isSameDay,
    addDays,
    eachDayOfInterval
} from 'date-fns';
import { useAuth } from '../context/AuthContext';

const CalendarView = () => {
    const { leaves, holidays } = useAuth();
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const renderHeader = () => {
        return (
            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <h2 style={styles.monthTitle}>{format(currentMonth, 'MMMM yyyy')}</h2>
                    <div style={styles.navBtns}>
                        <button onClick={prevMonth} style={styles.navBtn}><ChevronLeft size={20} /></button>
                        <button onClick={nextMonth} style={styles.navBtn}><ChevronRight size={20} /></button>
                    </div>
                </div>
                <div style={styles.headerRight}>
                    <div style={styles.legend}>
                        <div style={styles.legendItem}><span style={{ ...styles.dot, backgroundColor: 'var(--primary)' }}></span><span>Leave</span></div>
                        <div style={styles.legendItem}><span style={{ ...styles.dot, backgroundColor: '#f59e0b' }}></span><span>Holiday</span></div>
                    </div>
                    <button className="btn btn-primary">
                        <Plus size={18} />
                        <span>Apply Leave</span>
                    </button>
                </div>
            </div>
        );
    };

    const renderDays = () => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return (
            <div style={styles.daysRow}>
                {days.map((day, i) => (
                    <div key={i} style={styles.dayHeader}>{day}</div>
                ))}
            </div>
        );
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);

        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = "";

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, "d");
                const cloneDay = day;

                const holiday = holidays.find(h => isSameDay(new Date(h.date), day));
                const dayLeaves = leaves.filter(l => {
                    const start = new Date(l.startDate);
                    const end = new Date(l.endDate);
                    return day >= start && day <= end && l.status === 'approved';
                });

                days.push(
                    <div
                        key={day}
                        style={{
                            ...styles.cell,
                            color: !isSameMonth(day, monthStart) ? 'var(--muted-foreground)' : 'var(--foreground)',
                            backgroundColor: isSameDay(day, new Date()) ? '#f0f4ff' : 'transparent',
                        }}
                    >
                        <span style={styles.number}>{formattedDate}</span>
                        <div style={styles.events}>
                            {holiday && (
                                <div style={styles.holidayEvent} title={holiday.name}>
                                    {holiday.name}
                                </div>
                            )}
                            {dayLeaves.map((leave, idx) => (
                                <div key={idx} style={styles.leaveEvent} title={`${leave.employeeName}: ${leave.type}`}>
                                    {leave.employeeName.split(' ')[0]}
                                </div>
                            ))}
                        </div>
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div style={styles.row} key={day}>
                    {days}
                </div>
            );
            days = [];
        }
        return <div style={styles.body}>{rows}</div>;
    };

    return (
        <DashboardLayout title="Leave Calendar">
            <div className="card" style={styles.calendarContainer}>
                {renderHeader()}
                {renderDays()}
                {renderCells()}
            </div>
        </DashboardLayout>
    );
};

const styles = {
    calendarContainer: {
        padding: '1.5rem',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
    },
    headerLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
    },
    monthTitle: {
        fontSize: '1.5rem',
        fontWeight: '700',
        minWidth: '200px',
    },
    navBtns: {
        display: 'flex',
        gap: '0.5rem',
    },
    navBtn: {
        width: '36px',
        height: '36px',
        borderRadius: '10px',
        border: '1px solid var(--border)',
        backgroundColor: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: 'var(--muted-foreground)',
        transition: 'all 0.2s',
    },
    headerRight: {
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
    },
    legend: {
        display: 'flex',
        gap: '1rem',
    },
    legendItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.875rem',
        color: 'var(--muted-foreground)',
    },
    dot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
    },
    daysRow: {
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        borderBottom: '1px solid var(--border)',
        backgroundColor: '#fafafa',
    },
    dayHeader: {
        padding: '1rem',
        textAlign: 'center',
        fontSize: '0.75rem',
        fontWeight: '700',
        color: 'var(--muted-foreground)',
        textTransform: 'uppercase',
    },
    body: {
        borderLeft: '1px solid var(--border)',
        borderTop: '1px solid var(--border)',
    },
    row: {
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
    },
    cell: {
        height: '120px',
        padding: '0.75rem',
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    number: {
        fontSize: '0.875rem',
        fontWeight: '600',
    },
    events: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        overflow: 'hidden',
    },
    holidayEvent: {
        fontSize: '0.7rem',
        padding: '4px 8px',
        backgroundColor: '#fffbeb',
        color: '#92400e',
        borderRadius: '4px',
        borderLeft: '3px solid #f59e0b',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },
    leaveEvent: {
        fontSize: '0.7rem',
        padding: '4px 8px',
        backgroundColor: '#f0f4ff',
        color: 'var(--primary)',
        borderRadius: '4px',
        borderLeft: '3px solid var(--primary)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    }
};

export default CalendarView;
