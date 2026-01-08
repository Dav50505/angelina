import React from 'react';

const AddOnList = ({ sections, selectedAddOns, onToggleAddOn }) => {
    if (!sections || sections.length === 0) return null;

    return (
        <div style={styles.container}>
            <div style={styles.grid}>
                {sections.map((section) => (
                    <div key={section.id} style={styles.card}>
                        {/* Image Header with Overlay Title */}
                        <div style={styles.imageHeader}>
                            <img src={section.image} alt={section.title} style={styles.image} />
                            <div style={styles.imageOverlay} />
                            <h3 style={styles.headerTitle}>{section.title}</h3>
                        </div>

                        {/* Options List */}
                        <div style={styles.content}>
                            {section.subtitle && <p style={styles.subtitle}>{section.subtitle}</p>}

                            <div style={styles.optionsList}>
                                {section.options.map((option) => {
                                    const isSelected = selectedAddOns.includes(option.id);
                                    return (
                                        <div key={option.id} style={styles.optionItem} onClick={() => onToggleAddOn(option.id)}>
                                            <div style={styles.checkboxColumn}>
                                                <div style={{
                                                    ...styles.checkbox,
                                                    backgroundColor: isSelected ? 'var(--color-accent)' : '#fff',
                                                    borderColor: isSelected ? 'var(--color-accent)' : '#ccc'
                                                }}>
                                                    {isSelected && <span style={styles.checkIcon}>✓</span>}
                                                </div>
                                            </div>
                                            <div style={styles.detailsColumn}>
                                                <div style={styles.topRow}>
                                                    <span style={styles.label}>{option.label}</span>
                                                    <span style={styles.price}>${option.price.toFixed(2)}</span>
                                                </div>
                                                {option.note && <p style={styles.note}>{option.note}</p>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '4px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
    },
    imageHeader: {
        position: 'relative',
        height: '220px',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.2)', // Slight tint to make text pop
    },
    headerTitle: {
        position: 'absolute',
        bottom: '1rem',
        left: '1.5rem',
        color: '#fff',
        fontSize: '2.5rem',
        fontFamily: 'var(--font-heading)',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        margin: 0,
        textShadow: '0 2px 4px rgba(0,0,0,0.3)',
    },
    content: {
        padding: '2rem',
        flex: 1,
    },
    subtitle: {
        color: '#666',
        marginBottom: '1.5rem',
        fontSize: '0.9rem',
        fontStyle: 'italic',
    },
    optionsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    optionItem: {
        display: 'flex',
        alignItems: 'flex-start',
        cursor: 'pointer',
    },
    checkboxColumn: {
        marginRight: '1rem',
        paddingTop: '0.2rem', // Align with text cap height
    },
    checkbox: {
        width: '20px',
        height: '20px',
        borderRadius: '2px',
        border: '1px solid #ccc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s',
    },
    checkIcon: {
        color: '#fff',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    detailsColumn: {
        flex: 1,
    },
    topRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: '0.2rem',
    },
    label: {
        fontSize: '1rem',
        color: '#333',
        fontWeight: '500',
    },
    price: {
        fontSize: '1rem',
        fontWeight: '600',
        color: '#333',
    },
    note: {
        fontSize: '0.85rem',
        color: '#777',
        lineHeight: '1.4',
        margin: 0,
        maxWidth: '90%',
    }
};

export default AddOnList;
