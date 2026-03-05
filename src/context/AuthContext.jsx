import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockLeaves, mockTimesheets, leaveBalances, mockHolidays } from '../data/mockData';

const AuthContext = createContext();

const ROLE_LEVELS = {
    employee: 1,
    teamlead: 2,
    manager: 3,
    admin: 4
};

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    // Dynamic Data Store
    const [leaves, setLeaves] = useState(mockLeaves);
    const [timesheets, setTimesheets] = useState(mockTimesheets);
    const [balances, setBalances] = useState(leaveBalances);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const login = (userData) => {
        const formattedUser = userData?.email ? {
            name: userData.name || 'User',
            role: userData.role || 'employee',
            designation: {
                admin: 'System Admin',
                manager: 'Project Manager',
                teamlead: 'Team Lead',
                employee: 'Software Developer'
            }[userData.role || 'employee'],
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100',
        } : {
            name: 'Mr Smith',
            role: 'admin',
            designation: 'Sr. HR Manager',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100',
        };

        setUser(formattedUser);
        setIsAuthenticated(true);
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
    };

    const updateProfile = (data) => {
        setUser(prev => ({ ...prev, ...data }));
    };

    const checkPermission = (requiredRole) => {
        if (!user) return false;
        return ROLE_LEVELS[user.role] >= ROLE_LEVELS[requiredRole];
    };

    // Leave Management Functions
    const addLeave = (newLeave) => {
        const leaveWithId = {
            ...newLeave,
            id: `LV-00${leaves.length + 1}`,
            employeeName: user.name,
            status: 'pending',
            appliedDate: new Date().toISOString().split('T')[0]
        };
        setLeaves(prev => [leaveWithId, ...prev]);

        // Update local balances (simulated)
        const typeKey = newLeave.type.split(' ')[0].toLowerCase(); // annual, sick, casual
        if (balances[typeKey]) {
            setBalances(prev => ({
                ...prev,
                [typeKey]: {
                    ...prev[typeKey],
                    pending: prev[typeKey].pending + 1
                }
            }));
        }
        return true;
    };

    const updateLeaveStatus = (id, status, comment) => {
        setLeaves(prev => prev.map(leave => {
            if (leave.id === id) {
                // If approved, move from pending to used
                if (status === 'approved') {
                    const typeKey = leave.type.split(' ')[0].toLowerCase();
                    setBalances(prevBal => {
                        const current = prevBal[typeKey];
                        if (!current) return prevBal;
                        return {
                            ...prevBal,
                            [typeKey]: {
                                ...current,
                                pending: Math.max(0, current.pending - 1),
                                used: current.used + leave.days
                            }
                        };
                    });
                } else if (status === 'rejected') {
                    const typeKey = leave.type.split(' ')[0].toLowerCase();
                    setBalances(prevBal => {
                        const current = prevBal[typeKey];
                        if (!current) return prevBal;
                        return {
                            ...prevBal,
                            [typeKey]: {
                                ...current,
                                pending: Math.max(0, current.pending - 1)
                            }
                        };
                    });
                }
                return { ...leave, status, managerComment: comment };
            }
            return leave;
        }));
    };

    // Timesheet Management
    const addTimesheet = (newTS) => {
        const tsWithId = {
            ...newTS,
            id: `TS-00${timesheets.length + 1}`,
            employeeName: user.name,
            status: 'pending'
        };
        setTimesheets(prev => [tsWithId, ...prev]);
    };

    const updateTimesheetStatus = (id, status) => {
        setTimesheets(prev => prev.map(ts => ts.id === id ? { ...ts, status } : ts));
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            isCollapsed,
            setIsCollapsed,
            theme,
            toggleTheme,
            login,
            logout,
            updateProfile,
            checkPermission,
            leaves,
            timesheets,
            balances,
            addLeave,
            updateLeaveStatus,
            addTimesheet,
            updateTimesheetStatus,
            holidays: mockHolidays
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
