import React, { useState } from 'react';

// Add dynamic styles for hover effects and positioning
const styleSheet = `
    [data-position="left"] {
        left: 1rem;
    }
    [data-position="right"] {
        right: 1rem;
    }
    .grid-card-hover:hover {
        transform: translateY(-4px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    }
    .grid-card-hover:hover .grid-image-overlay {
        opacity: 1;
    }
`;

const AddOnList = ({ sections, selectedAddOns, onToggleAddOn }) => {
    const [sliderPositions, setSliderPositions] = useState({});
    const [quantities, setQuantities] = useState({});

    if (!sections || sections.length === 0) return null;

    const handleSliderChange = (sectionId, value) => {
        setSliderPositions(prev => ({ ...prev, [sectionId]: value }));
    };

    const handleQuantityChange = (sectionId, value) => {
        setQuantities(prev => ({ ...prev, [sectionId]: parseInt(value) || 1 }));
    };

    const renderSliderSection = (section) => {
        const sliderValue = sliderPositions[section.id] || 50;
        const quantity = quantities[section.id] || 1;

        return (
            <div key={section.id} style={styles.sliderCard}>
                <h3 style={styles.sliderTitle}>{section.title} — ${section.price}</h3>
                
                {section.description && (
                    <p style={styles.sliderDescription}>{section.description}</p>
                )}
                
                {section.note && (
                    <p style={styles.sliderNote}>{section.note}</p>
                )}

                {/* Before/After Slider */}
                <div style={styles.sliderContainer}>
                    <div style={styles.sliderImageWrapper}>
                        <img 
                            src={section.beforeImage} 
                            alt="Before" 
                            style={styles.sliderImageBase}
                        />
                        <div 
                            style={{
                                ...styles.sliderImageOverlay,
                                clipPath: `inset(0 ${100 - sliderValue}% 0 0)`
                            }}
                        >
                            <img 
                                src={section.afterImage} 
                                alt="After" 
                                style={styles.sliderImageBase}
                            />
                        </div>
                        <div 
                            style={{
                                ...styles.sliderHandle,
                                left: `${sliderValue}%`
                            }}
                        >
                            <div style={styles.sliderHandleLine} />
                        </div>
                        <div style={styles.sliderLabel} data-position="left">Before</div>
                        <div style={styles.sliderLabel} data-position="right">After</div>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={sliderValue}
                        onChange={(e) => handleSliderChange(section.id, e.target.value)}
                        style={styles.sliderInput}
                    />
                </div>

                {/* Bullets if available */}
                {section.bullets && section.bullets.length > 0 && (
                    <ul style={styles.bulletList}>
                        {section.bullets.map((bullet, idx) => (
                            <li key={idx} style={styles.bulletItem}>{bullet}</li>
                        ))}
                    </ul>
                )}

                {/* Quantity Input */}
                <div style={styles.quantityRow}>
                    <label style={styles.quantityLabel}>Quantity</label>
                    <div style={styles.quantityInputWrapper}>
                        <label style={styles.qtyLabel}>QTY</label>
                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => handleQuantityChange(section.id, e.target.value)}
                            style={styles.quantityInput}
                        />
                        <span style={styles.quantityPrice}>${(section.price * quantity).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        );
    };

    const renderGridSection = (section) => {
        return (
            <div key={section.id} style={styles.gridSection}>
                <style>{styleSheet}</style>
                <h3 style={styles.gridSectionTitle}>{section.title}</h3>
                <div style={styles.gridContainer}>
                    {section.gridItems.map((item) => (
                        <div key={item.id} style={styles.gridCard} className="grid-card-hover">
                            <div style={styles.gridImageWrapper}>
                                <img 
                                    src={item.beforeImage} 
                                    alt={`${item.title} Before`} 
                                    style={styles.gridImage}
                                />
                                <div style={styles.gridImageOverlay} className="grid-image-overlay">
                                    <img 
                                        src={item.afterImage} 
                                        alt={`${item.title} After`} 
                                        style={styles.gridImage}
                                    />
                                </div>
                                <div style={styles.gridLabel} data-position="left">Before</div>
                                <div style={styles.gridLabel} data-position="right">After</div>
                            </div>
                            <div style={styles.gridContent}>
                                <h4 style={styles.gridItemTitle}>{item.title}</h4>
                                <p style={styles.gridItemDescription}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderOptionsSection = (section) => {
        return (
            <div key={section.id} style={styles.card}>
                {/* Image Header with Overlay Title */}
                <div style={styles.imageHeader}>
                    <img src={section.image} alt={section.title} style={styles.image} />
                    <div style={styles.imageOverlay} />
                    <h3 style={styles.headerTitle}>{section.title}</h3>
                </div>

                {/* Options List */}
                <div style={styles.content}>
                    {section.description && (
                        <p style={styles.sectionDescription}>{section.description}</p>
                    )}
                    {section.exampleWorkLink && (
                        <a href={section.exampleWorkLink} style={styles.exampleLink} target="_blank" rel="noopener noreferrer">
                            See Example Work
                        </a>
                    )}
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
                                        {option.details && option.details.length > 0 && (
                                            <ul style={styles.detailsList}>
                                                {option.details.map((detail, idx) => (
                                                    <li key={idx} style={styles.detailItem}>{detail}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div style={styles.container}>
            <div style={styles.grid}>
                {sections.map((section) => {
                    if (section.type === 'slider') {
                        return renderSliderSection(section);
                    } else if (section.type === 'grid') {
                        return renderGridSection(section);
                    } else {
                        return renderOptionsSection(section);
                    }
                })}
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
    },
    sectionDescription: {
        fontSize: '0.95rem',
        color: '#555',
        lineHeight: '1.6',
        marginBottom: '1.5rem',
        fontStyle: 'italic',
    },
    exampleLink: {
        display: 'inline-block',
        fontSize: '0.9rem',
        color: 'var(--color-accent)',
        textDecoration: 'none',
        marginBottom: '1.5rem',
        fontStyle: 'italic',
        borderBottom: '1px solid var(--color-accent)',
        paddingBottom: '2px',
    },
    detailsList: {
        marginTop: '0.5rem',
        paddingLeft: '1.2rem',
        listStyleType: 'disc',
    },
    detailItem: {
        fontSize: '0.85rem',
        color: '#666',
        lineHeight: '1.5',
        marginBottom: '0.3rem',
    },
    // Slider section styles
    sliderCard: {
        backgroundColor: '#fff',
        borderRadius: '4px',
        padding: '2rem',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        gridColumn: '1 / -1', // Full width
    },
    sliderTitle: {
        fontSize: '1.5rem',
        fontWeight: '600',
        marginBottom: '1rem',
        color: '#333',
    },
    sliderDescription: {
        fontSize: '0.95rem',
        color: '#555',
        lineHeight: '1.6',
        marginBottom: '0.5rem',
    },
    sliderNote: {
        fontSize: '0.85rem',
        color: '#777',
        fontStyle: 'italic',
        marginBottom: '1.5rem',
    },
    sliderContainer: {
        marginBottom: '1.5rem',
    },
    sliderImageWrapper: {
        position: 'relative',
        width: '100%',
        height: '400px',
        borderRadius: '4px',
        overflow: 'hidden',
        marginBottom: '1rem',
        userSelect: 'none',
    },
    sliderImageBase: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
    },
    sliderImageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
    },
    sliderHandle: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: '4px',
        backgroundColor: '#fff',
        cursor: 'ew-resize',
        transform: 'translateX(-50%)',
        zIndex: 10,
        pointerEvents: 'none',
    },
    sliderHandleLine: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '40px',
        height: '40px',
        backgroundColor: '#fff',
        borderRadius: '50%',
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
    },
    sliderLabel: {
        position: 'absolute',
        top: '1rem',
        padding: '0.5rem 1rem',
        backgroundColor: 'rgba(0,0,0,0.6)',
        color: '#fff',
        fontSize: '0.9rem',
        fontWeight: '600',
        borderRadius: '4px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
    },
    sliderInput: {
        width: '100%',
        height: '4px',
        borderRadius: '2px',
        outline: 'none',
        opacity: 0.7,
        transition: 'opacity 0.2s',
        cursor: 'pointer',
    },
    bulletList: {
        marginTop: '1rem',
        marginBottom: '1.5rem',
        paddingLeft: '1.5rem',
        listStyleType: 'disc',
    },
    bulletItem: {
        fontSize: '0.9rem',
        color: '#666',
        lineHeight: '1.6',
        marginBottom: '0.5rem',
    },
    quantityRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '1.5rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid #eee',
    },
    quantityLabel: {
        fontSize: '1rem',
        fontWeight: '600',
        color: '#333',
    },
    quantityInputWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
    },
    qtyLabel: {
        fontSize: '0.9rem',
        color: '#666',
        fontWeight: '500',
    },
    quantityInput: {
        width: '80px',
        padding: '0.5rem',
        border: '1px solid #ccc',
        borderRadius: '4px',
        fontSize: '1rem',
        textAlign: 'center',
    },
    quantityPrice: {
        fontSize: '1.1rem',
        fontWeight: '600',
        color: '#333',
        minWidth: '80px',
        textAlign: 'right',
    },
    // Grid section styles
    gridSection: {
        gridColumn: '1 / -1', // Full width
        backgroundColor: '#f9f9f9',
        borderRadius: '4px',
        padding: '2rem',
    },
    gridSectionTitle: {
        fontSize: '2rem',
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: '2rem',
        color: '#333',
        textTransform: 'uppercase',
        letterSpacing: '2px',
    },
    gridContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
    },
    gridCard: {
        backgroundColor: '#fff',
        borderRadius: '4px',
        overflow: 'hidden',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        transition: 'transform 0.2s, boxShadow 0.2s',
        cursor: 'pointer',
    },
    gridImageWrapper: {
        position: 'relative',
        width: '100%',
        height: '200px',
        overflow: 'hidden',
    },
    gridImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
    },
    gridImageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 0,
        transition: 'opacity 0.3s',
    },
    gridLabel: {
        position: 'absolute',
        top: '0.5rem',
        padding: '0.25rem 0.75rem',
        backgroundColor: 'rgba(0,0,0,0.7)',
        color: '#fff',
        fontSize: '0.75rem',
        fontWeight: '600',
        borderRadius: '3px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    gridContent: {
        padding: '1.25rem',
    },
    gridItemTitle: {
        fontSize: '1.1rem',
        fontWeight: '600',
        marginBottom: '0.5rem',
        color: '#333',
    },
    gridItemDescription: {
        fontSize: '0.85rem',
        color: '#666',
        lineHeight: '1.5',
        margin: 0,
    }
};

export default AddOnList;
