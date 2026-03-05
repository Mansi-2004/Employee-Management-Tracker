import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

import { useAuth } from '../../context/AuthContext';

const DashboardLayout = ({ children, title }) => {
    const { isCollapsed } = useAuth();

    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content" style={{
                marginLeft: isCollapsed ? '80px' : 'var(--sidebar-width)',
                transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>
                <Header title={title} />
                <div style={styles.content}>
                    {children}
                </div>
            </main>
        </div>
    );
};

const styles = {
    content: {
        maxWidth: '1400px',
        margin: '0 auto',
    }
};

export default DashboardLayout;
