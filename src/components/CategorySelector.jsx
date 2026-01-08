import React from 'react';

const categories = [
    {
        id: 'listing',
        label: 'LISTING MEDIA',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'rental',
        label: 'RENTAL MEDIA',
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'land',
        label: 'LAND & LOT',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'branding',
        label: 'BRANDING MEDIA',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
];

const CategorySelector = ({ selectedCategory, onSelectCategory }) => {
    return (
        <div style={styles.container}>
            <div style={styles.grid}>
                {categories.map((category) => {
                    const isSelected = selectedCategory === category.id;
                    return (
                        <div
                            key={category.id}
                            style={{
                                ...styles.card,
                                border: isSelected ? '4px solid var(--color-accent)' : '4px solid transparent'
                            }}
                            onClick={() => onSelectCategory(category.id)}
                        >
                            <img src={category.image} alt={category.label} style={styles.bgImage} />
                            <div style={{
                                ...styles.overlay,
                                backgroundColor: isSelected ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.3)'
                            }} />
                            <h2 style={styles.label}>{category.label}</h2>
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
    }
};

export default CategorySelector;
