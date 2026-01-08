import React from 'react';

const OrderSummary = ({ packageItem, addOnItems }) => {
    const packagePrice = packageItem ? packageItem.price : 0;
    const addOnsPrice = addOnItems.reduce((acc, item) => acc + item.price, 0);
    const subtotal = packagePrice + addOnsPrice;
    const tax = subtotal * 0.0825; // Example tax rate
    const total = subtotal + tax;

    if (!packageItem && addOnItems.length === 0) return null;

    return (
        <div style={styles.wrapper}>
            <div style={styles.container}>
                <h3 style={styles.title}>Order Summary</h3>

                <div style={styles.items}>
                    {packageItem && (
                        <div style={styles.row}>
                            <span>{packageItem.title}</span>
                            <span>${packageItem.price.toFixed(2)}</span>
                        </div>
                    )}
                    {addOnItems.map(item => (
                        <div key={item.id} style={styles.row}>
                            <span>{item.title}</span>
                            <span>${item.price.toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div style={styles.divider} />

                <div style={styles.totals}>
                    <div style={styles.row}>
                        <span>Sub-Total</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div style={styles.row}>
                        <span>Sales Tax (8.25%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div style={{ ...styles.row, marginTop: '1rem', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                        <span>TOTAL DUE</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>

                <button style={styles.button}>PLACE MY ORDER</button>
            </div>
        </div>
    );
};

const styles = {
    wrapper: {
        backgroundColor: '#fff',
        borderTop: '1px solid #eee',
        padding: '2rem',
        marginTop: '3rem',
        boxShadow: '0 -4px 10px rgba(0,0,0,0.05)',
        position: 'sticky',
        bottom: 0,
        zIndex: 100,
    },
    container: {
        maxWidth: '800px',
        margin: '0 auto',
    },
    title: {
        textAlign: 'center',
        marginBottom: '1.5rem',
        textTransform: 'uppercase',
    },
    items: {
        marginBottom: '1rem',
    },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.5rem',
        fontSize: '0.95rem',
    },
    divider: {
        height: '1px',
        backgroundColor: '#eee',
        margin: '1rem 0',
    },
    totals: {
        marginBottom: '2rem',
    },
    button: {
        display: 'block',
        width: '100%',
        backgroundColor: 'var(--color-primary)',
        color: '#fff',
        padding: '1rem',
        fontSize: '1.1rem',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        transition: 'background-color 0.3s',
    }
};

export default OrderSummary;
