import React from 'react';

const Header = () => {
    return (
        <header style={styles.header}>
            <div style={styles.logoContainer}>
                {/* Placeholder for Logo - In a real app, use an <img> tag */}
                <h1 style={styles.logoText}>BROOKE HAVEN <span style={styles.mediaText}>media</span></h1>
            </div>
        </header>
    );
};

const styles = {
    header: {
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-accent)',
        padding: '2rem 1rem',
        textAlign: 'center',
        marginBottom: '2rem',
    },
    logoContainer: {
        maxWidth: '1200px',
        margin: '0 auto',
    },
    logoText: {
        fontFamily: 'var(--font-heading)',
        fontSize: '2.5rem',
        letterSpacing: '0.1em',
        color: 'var(--color-accent)',
        margin: 0,
        textTransform: 'uppercase',
    },
    mediaText: {
        display: 'block',
        fontSize: '1rem',
        letterSpacing: '0.3em',
        marginTop: '0.5rem',
        color: '#fff',
        fontFamily: 'var(--font-body)',
    }
};

export default Header;
