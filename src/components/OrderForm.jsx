import React from 'react';

const OrderForm = ({ formData, onChange }) => {
    return (
        <div style={styles.container}>
            <h3 style={styles.sectionTitle}>Property Information</h3>
            <div style={styles.grid}>
                <div style={styles.field}>
                    <label style={styles.label}>Street Address *</label>
                    <input
                        type="text"
                        style={styles.input}
                        value={formData.address}
                        onChange={(e) => onChange('address', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>City *</label>
                    <input
                        type="text"
                        style={styles.input}
                        value={formData.city}
                        onChange={(e) => onChange('city', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>State *</label>
                    <input
                        type="text"
                        style={styles.input}
                        value={formData.state}
                        onChange={(e) => onChange('state', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>Zip Code *</label>
                    <input
                        type="text"
                        style={styles.input}
                        value={formData.zip}
                        onChange={(e) => onChange('zip', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>Square Feet (Approx) *</label>
                    <input
                        type="number"
                        style={styles.input}
                        value={formData.sqft}
                        onChange={(e) => onChange('sqft', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>MLS # (Optional)</label>
                    <input
                        type="text"
                        style={styles.input}
                        value={formData.mls}
                        onChange={(e) => onChange('mls', e.target.value)}
                    />
                </div>
            </div>

            <h3 style={styles.sectionTitle}>Contact Information</h3>
            <div style={styles.grid}>
                <div style={styles.field}>
                    <label style={styles.label}>Full Name *</label>
                    <input
                        type="text"
                        style={styles.input}
                        value={formData.name}
                        onChange={(e) => onChange('name', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>Email Address *</label>
                    <input
                        type="email"
                        style={styles.input}
                        value={formData.email}
                        onChange={(e) => onChange('email', e.target.value)}
                    />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>Phone Number *</label>
                    <input
                        type="tel"
                        style={styles.input}
                        value={formData.phone}
                        onChange={(e) => onChange('phone', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '3rem auto',
        padding: '0 2rem',
    },
    sectionTitle: {
        fontSize: '1.5rem',
        marginBottom: '1.5rem',
        marginTop: '2rem',
        borderBottom: '1px solid #eee',
        paddingBottom: '0.5rem',
        color: 'var(--color-primary)',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
    },
    label: {
        marginBottom: '0.5rem',
        fontSize: '0.9rem',
        fontWeight: '600',
        color: '#444',
    },
    input: {
        padding: '0.8rem',
        borderRadius: '4px',
        border: '1px solid #ccc',
        fontSize: '1rem',
        fontFamily: 'var(--font-body)',
    }
};

export default OrderForm;
