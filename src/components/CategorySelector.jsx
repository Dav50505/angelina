import React, { useState } from 'react';

const categories = [
    {
        id: 'listing',
        label: 'LISTING MEDIA',
        description: 'Professional visual assets designed to support MLS listings and digital marketing.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'land',
        label: 'LAND & LOT',
        description: 'Focused, aerial, and ground-level media that communicates scale, access, and location.',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'commercial',
        label: 'COMMERCIAL & BRANDING MEDIA',
        description: 'Strategic visual content for business, developments, and agent branding.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
];

const CategorySelector = ({ selectedCategory, onSelectCategory }) => {
    const [hoveredCategory, setHoveredCategory] = useState(null);

    return (
        <div style={styles.container}>
            <div style={styles.grid}>
                {categories.map((category) => {
                    const isSelected = selectedCategory === category.id;
                    const isHovered = hoveredCategory === category.id;
                    return (
                        <div
                            key={category.id}
                            style={{
                                ...styles.card,
                                border: isSelected ? '4px solid var(--color-accent)' : '4px solid transparent'
                            }}
                            onClick={() => onSelectCategory(category.id)}
                            onMouseEnter={() => setHoveredCategory(category.id)}
                            onMouseLeave={() => setHoveredCategory(null)}
                        >
                            <img src={category.image} alt={category.label} style={styles.bgImage} />
                            <div style={{
                                ...styles.overlay,
                                backgroundColor: isSelected ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.3)'
                            }} />
                            <h2 style={styles.label}>{category.label}</h2>
                            {isHovered && (
                                <div style={styles.descriptionOverlay}>
                                    <p style={styles.description}>{category.description}</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '3rem auto',
        padding: '0 1rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
    },
    card: {
        position: 'relative',
        aspectRatio: '1 / 1', // Square cards as seen in screenshot
        cursor: 'pointer',
        borderRadius: '8px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
    },
    bgImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        transition: 'background-color 0.3s',
    },
    label: {
        position: 'relative',
        color: '#fff',
        fontSize: '1.8rem',
        textAlign: 'center',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        zIndex: 2,
        maxWidth: '80%',
        lineHeight: '1.1',
    },
    descriptionOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        padding: '2rem 1.5rem',
        background: 'linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.7))',
        backdropFilter: 'blur(2px)',
        zIndex: 3,
        animation: 'slideUp 0.3s ease-out',
        borderTop: '1px solid rgba(255,255,255,0.1)',
    },
    description: {
        color: '#fff',
        fontSize: '1rem',
        textAlign: 'center',
        margin: 0,
        lineHeight: '1.6',
        fontWeight: '300',
        letterSpacing: '0.3px',
        textShadow: '0 1px 3px rgba(0,0,0,0.3)',
        fontStyle: 'italic',
    }
};

export default CategorySelector;
