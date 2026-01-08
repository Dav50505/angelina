export const packagesData = {
    listing: [
        {
            id: 'listing-classic',
            title: 'CLASSIC',
            price: 150,
            regularPrice: 200,
            image: 'https://images.unsplash.com/photo-1600596542815-200908d1ee5b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '25 High Res Photos',
                'Blue Sky Replacement',
                'Fireplace Enhancement',
                'Next Day Delivery'
            ]
        },
        {
            id: 'listing-signature',
            title: 'SIGNATURE',
            price: 225,
            regularPrice: 300,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '40 High Res Photos',
                'Blue Sky Replacement',
                'Fireplace Enhancement',
                'TV Screen Replacement',
                'Next Day Delivery'
            ]
        },
        {
            id: 'listing-premium',
            title: 'PREMIUM',
            price: 350,
            regularPrice: 450,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                'Unlimited Photos',
                'Aerial Drone Photos (5-7)',
                '3D Matterport Tour (up to 2500 sq ft)',
                'Marketing Kit'
            ]
        }
    ],
    rental: [
        {
            id: 'rental-basic',
            title: 'BASIC RENTAL',
            price: 120,
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: ['15 Photos', 'Basic Editing']
        }
    ],
    land: [
        {
            id: 'land-basic',
            title: 'LAND PHOTOS',
            price: 100,
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: ['10 Ground Photos', 'Lot Lines']
        }
    ],
    branding: []
};

// New structure for "Card + Options" layout
export const addOnsData = [
    {
        id: 'photos-section',
        title: 'PHOTOS', // Overlay Text
        image: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        options: [
            {
                id: 'opt-15-25',
                label: '15-25 Photos',
                price: 150,
                note: 'Recommended for properties less than 1,500sqft'
            },
            {
                id: 'opt-30-40',
                label: '30-40 Photos',
                price: 200,
                note: 'Recommended for properties less than 2,000sqft'
            },
            {
                id: 'opt-45-55',
                label: '45-55 Photos',
                price: 250,
                note: 'Recommended for houses less than 3,000sqft'
            },
            {
                id: 'opt-60-70',
                label: '60-70 Photos',
                price: 300,
                note: 'Recommended for houses less than 4,000sqft'
            },
            {
                id: 'opt-75-85',
                label: '75-85 Photos',
                price: 350,
                note: 'Recommended for houses less than 5,000sqft'
            },
            {
                id: 'opt-100',
                label: '100 Photos',
                price: 400,
                note: 'Recommended for houses less than 6,000sqft'
            }
        ]
    },
    {
        id: 'str-section',
        title: 'PHOTOS', // Overlay Text - keeping consistent with screenshot
        subtitle: 'Pricing for STR and Income Properties', // Extra header info
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        options: [
            {
                id: 'str-40-50',
                label: '40-50 Photos',
                price: 300,
                note: 'Recommended for houses less than 3,000sqft'
            }
        ]
    },
    {
        id: 'drone-section',
        title: 'AERIAL',
        image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        options: [
            { id: 'drone-5-7', label: 'Drone Photos (5-7)', price: 75 },
            { id: 'drone-10-15', label: 'Drone Photos (10-15)', price: 125 },
            { id: 'drone-video', label: 'Drone Video Layout', price: 150, note: '30-60 sec aerial video with music' }
        ]
    },
    {
        id: 'video-section',
        title: 'VIDEO',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        options: [
            { id: 'video-walkthrough', label: 'Cinematic Walkthrough', price: 250, note: 'Reel style highlight video' },
            { id: 'video-social', label: 'Social Media Cut (Vertical)', price: 100 }
        ]
    }
];
