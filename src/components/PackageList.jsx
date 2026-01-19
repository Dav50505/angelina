import React from 'react';

const PackageList = ({ packages, selectedPackageId, onSelectPackage }) => {
    if (!packages || packages.length === 0) return null;

    return (
        <div style={styles.container}>
            {packages.map((pkg) => (
                <div
                    key={pkg.id}
                    style={{
                        ...styles.card,
                        borderColor: selectedPackageId === pkg.id ? 'var(--color-accent)' : '#eee'
                    }}
                    onClick={() => onSelectPackage(pkg.id)}
                >
                    <div style={styles.imageContainer}>
                        {pkg.image && <img src={pkg.image} alt={pkg.title} style={styles.image} />}
                        <div style={styles.checkboxOverlay}>
                            <div style={{
                                ...styles.checkbox,
                                backgroundColor: selectedPackageId === pkg.id ? 'var(--color-accent)' : '#fff'
                            }}>
                                {selectedPackageId === pkg.id && <span style={styles.checkIcon}>✓</span>}
                            </div>
                        </div>
                        <div style={styles.titleOverlay}>
                            <h3>{pkg.title}</h3>
                        </div>
                    </div>

                    <div style={styles.content}>
                        <div style={styles.priceContainer}>
                            {pkg.regularPrice && (
                                <span style={styles.regularPrice}>reg. ${pkg.regularPrice}</span>
                            )}
                            <span style={styles.price}>${pkg.price}</span>
                        </div>
                        <ul style={styles.featureList}>
                            {pkg.features.map((feature, index) => (
                                <li key={index} style={styles.featureItem}>• {feature}</li>
                            ))}
                        </ul>
                        {pkg.description && (
                            <p style={styles.description}>{pkg.description}</p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '2rem auto',
        padding: '0 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: '#fff',
        border: '1px solid #eee',
        borderRadius: '8px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    },
    imageContainer: {
        position: 'relative',
        height: '180px',
        backgroundColor: '#333',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: 0.8,
    },
    titleOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        padding: '1rem',
        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
    },
    checkboxOverlay: {
        position: 'absolute',
        top: '1rem',
        left: '1rem',
        zIndex: 10,
    },
    checkbox: {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        border: '2px solid #fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
    },
    checkIcon: {
        color: '#fff',
        fontWeight: 'bold',
    },
    content: {
        padding: '1.5rem',
    },
    priceContainer: {
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'baseline',
        gap: '0.5rem',
    },
    regularPrice: {
        fontSize: '0.9rem',
        color: 'red',
        textDecoration: 'line-through',
    },
    price: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--color-primary)',
    },
    featureList: {
        color: '#666',
        fontSize: '0.9rem',
    },
    featureItem: {
        marginBottom: '0.5rem',
    },
    description: {
        marginTop: '1rem',
        paddingTop: '1rem',
        borderTop: '1px solid #eee',
        fontSize: '0.85rem',
        color: '#666',
        fontStyle: 'italic',
        lineHeight: '1.5',
    }
};

export default PackageList;
