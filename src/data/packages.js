export const packagesData = {
    listing: [
        {
            id: 'listing-essential',
            title: 'ESSENTIAL COLLECTION',
            price: 200,
            regularPrice: 280,
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '15-25 Photos',
                'Standard Aerials',
                'Schematic Floorplan'
            ],
            description: 'Good for: Smaller homes, condos, townhomes, and budget-conscious listings.'
        },
        {
            id: 'listing-signature',
            title: 'SIGNATURE COLLECTION',
            price: 300,
            regularPrice: 395,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '30-40 Photos',
                'Standard Aerials',
                'Schematic Floorplan',
                'Virtual Twilight (1 image)'
            ],
            description: 'Good for: Well-appointed homes requiring polished MLS imagery with a refined visual edge.'
        },
        {
            id: 'listing-elevated',
            title: 'ELEVATED COLLECTION',
            price: 400,
            regularPrice: 518,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '45-55 Photos',
                'Standard Aerials',
                'Drone Video',
                'Schematic Floorplan'
            ],
            description: 'Good for: Properties that benefit from elevated aerial motion and a more cinematic online presence.'
        },
        {
            id: 'listing-cinematic',
            title: 'CINEMATIC COLLECTION',
            price: 600,
            regularPrice: 715,
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '60-70 Photos',
                'Standard Aerials',
                'Standard Horizontal or Vertical Video',
                'Drone Video',
                'Schematic Floorplan',
                'Virtual Twilight (2 images)'
            ],
            description: 'Good for: Larger or higher-value homes requiring comprehensive visual coverage across MLS and marketing platforms.'
        },
        {
            id: 'listing-legacy',
            title: 'LEGACY COLLECTION',
            price: 700,
            regularPrice: 985,
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '60-70 Photos',
                'Standard Aerials',
                'Premium Horizontal and Vertical Video',
                'Drone Video',
                'Matterport 3D Tour',
                'Schematic Floorplan',
                'Virtual Twilight (3 images)'
            ],
            description: 'Good for: Distinctive properties where immersive presentation and elevated storytelling enhance buyer engagement.'
        },
        {
            id: 'listing-premier',
            title: 'PREMIER COLLECTION',
            price: 900,
            regularPrice: 1275,
            image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                '75-85 Photos',
                'Standard Aerials',
                'Premium Horizontal and Vertical Video',
                'Drone Video',
                'Matterport 3D Tour',
                'Schematic Floorplan',
                'Virtual Twilight (4 images)'
            ],
            description: 'Good for: Signature listings, new construction, and luxury properties requiring a fully realized visual marketing experience.'
        }
    ],
    land: [
        {
            id: 'land-essential',
            title: 'ESSENTIAL LAND COLLECTION',
            price: 115,
            image: '/Images/Aerial drone photos.webp',
            features: [
                'Up to 15 professionally edited images designed to clearly showcase the land, surroundings, and access points.',
                'Standard ground-level photos',
                'Aerial drone photos',
                'Marketing kit & single-property website'
            ],
            description: 'Good for: Vacant lots, small parcels, and budget-conscious land listings that still need clear aerial context.'
        },
        {
            id: 'land-signature',
            title: 'SIGNATURE LAND COLLECTION',
            price: 215,
            image: '/Images/Signature land collection.webp',
            features: [
                'Up to 15 professionally edited images to complete land media package that adds aerial motion to better communicate scale, location, and surroundings.',
                'Standard ground-level photos',
                'Aerial drone photos',
                'Aerial drone video',
                'Marketing kit & single-property website'
            ],
            description: 'Good for: Larger parcels and land listings where movement helps convey size and proximity.'
        }
    ],
    commercial: [
        {
            id: 'commercial-agent-lifestyle',
            title: 'AGENT LIFESTYLE SESSION',
            price: 100,
            image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                'One location',
                'Five edited images'
            ],
            description: 'Five professionally edited lifestyle photographs featuring the real estate agent at one selected location. Designed for branding, marketing materials, and social media use.'
        },
        {
            id: 'commercial-agent-lifestyle-two',
            title: 'AGENT LIFESTYLE SESSION – TWO LOCATIONS',
            price: 175,
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                'Two locations',
                'Ten edited images'
            ],
            description: 'Ten professionally edited lifestyle photographs captured across two selected locations, offering greater variety for ongoing branding and marketing use.'
        },
        {
            id: 'commercial-welcome-home',
            title: 'WELCOME HOME MINI SESSION',
            price: 100,
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            features: [
                'On-location at buyer\'s new home',
                '5-8 professionally edited images'
            ],
            description: 'A short lifestyle photo session capturing buyers in front of their new home. A thoughtful, relationship-driven add-on designed for post-closing moments and social sharing.'
        }
    ]
};

// Listing Media specific add-ons (Photos, Drone, and Video sections)
export const listingMediaAddOns = [
    {
        id: 'photos-section',
        title: 'PHOTOS',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'All photo sets are MLS-ready and professionally edited. Exterior and Interior shots.',
        options: [
            {
                id: 'photos-15-25',
                label: '15-25 photos',
                price: 120,
                note: 'Recommended for properties less than 1,500 sqft'
            },
            {
                id: 'photos-30-40',
                label: '30-40 photos',
                price: 160,
                note: 'Recommended for properties less than 2,000 sqft'
            },
            {
                id: 'photos-45-55',
                label: '45-55 photos',
                price: 200,
                note: 'Recommended for properties less than 3,000 sqft'
            },
            {
                id: 'photos-60-70',
                label: '60-70 photos',
                price: 240,
                note: 'Recommended for properties less than 4,000 sqft'
            },
            {
                id: 'photos-75-85',
                label: '75-85 photos',
                price: 280,
                note: 'Recommended for properties less than 5,000 sqft'
            },
            {
                id: 'photos-100',
                label: '100 Photos',
                price: 400,
                note: 'Recommended for houses less than 6,000sqft'
            }
        ]
    },
    {
        id: 'drone-section',
        title: 'DRONE',
        image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        options: [
            {
                id: 'standard-aerials',
                label: 'Standard Aerials',
                price: 125,
                details: ['5-10 aerial drone photographs', 'FAA Compliant']
            },
            {
                id: 'drone-video',
                label: 'Drone Video',
                price: 120,
                details: ['Delivers elevated aerial perspectives that showcase the property and its surroundings with clarity and impact.', 'Up to 30 seconds.']
            }
        ]
    },
    {
        id: 'horizontal-video-section',
        title: 'HORIZONTAL VIDEO',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Cinematic property videos that highlight space, flow, and atmosphere through smooth movement and intentional composition— designed to capture attention, elevate presentation, and help listings stand out online. Good for MLS, YouTube, and Websites.',
        exampleWorkLink: '#',
        options: [
            {
                id: 'horizontal-standard',
                label: 'Standard Real Estate Video',
                price: 150,
                details: ['Clean, straightforward horizontal walkthrough', 'No Adds-on, No Detail Shots, Standard Real Estate Video']
            },
            {
                id: 'horizontal-premium',
                label: 'Premium Horizontal Video',
                price: 350,
                details: ['Optional Agent on Camera, Detail shots, Premium Editing, and Drone']
            }
        ]
    },
    {
        id: 'vertical-video-section',
        title: 'VERTICAL VIDEO',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'High-impact vertical videos designed for Instagram Reels, TikTok, and social media marketing. These videos focus on flow, detail, and visual storytelling to maximize engagement and showcase properties in a modern, scroll-stopping format. Good for Instagram, Reels, TikTok, Youtube, and Websites.',
        exampleWorkLink: '#',
        options: [
            {
                id: 'vertical-standard',
                label: 'Standard Real Estate Video',
                price: 150,
                details: ['Clean, straightforward vertical walkthrough', 'No Adds-on, No Detail Shots, Standard Real Estate Video']
            },
            {
                id: 'vertical-premium',
                label: 'Premium Vertical Video',
                price: 350,
                details: ['Optional Agent on Camera, Detail shots, Premium Editing, and Drone']
            }
        ]
    }
];

// Additional Services for Listing Media (sliders and grid add-ons)
export const listingMediaAdditionalServices = [
    // Main services with before/after sliders
    {
        id: 'community-photos-section',
        type: 'slider',
        title: 'Community Photos',
        price: 50,
        description: '5-10 professionally captured images showcasing nearby amenities, surroundings, and neighborhood highlights',
        note: 'add a drone photo of a community area, that features tennis courts, pool, etc',
        beforeImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        afterImage: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'virtual-twilight-section',
        type: 'slider',
        title: 'Virtual Twilight',
        price: 20,
        description: 'Daytime imagery reimagined into refined twilight scenes through professional digital enhancement no additional shoot required.',
        note: 'Individually priced per image',
        beforeImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        afterImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'lawn-replacement-section',
        type: 'slider',
        title: 'Lawn Replacement',
        price: 5,
        bullets: [
            'Digitally enhances lawn appearance with natural, vibrant greenery',
            'Eliminates dead, patchy, or bare areas',
            'Replaces brown or uneven grass for a clean, finished look',
            'Enhances overall presentation in aerial imagery',
            'Ideal for new construction or freshly seeded properties'
        ],
        beforeImage: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'virtual-staging-section',
        type: 'slider',
        title: 'Virtual Staging',
        price: 35,
        bullets: [
            'Highlights the versatility and potential of each space',
            'Ideal for marketing vacant properties',
            'Provides clear scale and perspective for buyers',
            'Enhances overall visual appeal and presentation',
            'Suitable for empty interiors, patios, and decks'
        ],
        beforeImage: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        afterImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    // ADD-ONS Grid section
    {
        id: 'addons-grid-section',
        type: 'grid',
        title: 'ADD-ONS',
        gridItems: [
            {
                id: 'faux-fire',
                title: 'Faux Fire',
                description: 'Adding Faux Fire to a fireplace, oven, or other item creates the illusion of a warm, cozy atmosphere.',
                beforeImage: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 25
            },
            {
                id: 'faux-twilight',
                title: 'Faux Twilight',
                description: 'Virtual twilights give daytime images the appearance of dusk through the magic of photo editing.',
                beforeImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 20
            },
            {
                id: 'green-up',
                title: 'Green Up',
                description: 'A full exterior Green Up makes Winter look like Summer with dense green grass and full leafy trees.',
                beforeImage: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 45
            },
            {
                id: 'sky-drop',
                title: 'Sky Drop',
                description: 'Digitally replacing dull grey skies with more vibrant skies, a warm and inviting image for a welcoming first impression.',
                beforeImage: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 5
            },
            {
                id: 'green-grass',
                title: 'Green Grass',
                description: 'Adding green grass can greatly increase the perceived value of a property.',
                beforeImage: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 7
            },
            {
                id: 'object-removal',
                title: 'Object Removal',
                description: 'Removing unwanted objects from an image helps to illustrate the property better.',
                beforeImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 20
            },
            {
                id: 'virtual-staging-grid',
                title: 'Virtual Staging',
                description: 'Digitally adding furnishings and design elements to vacant rooms is an affordable way of drawing in potential buyers.',
                beforeImage: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 35
            },
            {
                id: 'media-screen',
                title: 'Media Screen',
                description: 'Replacing TV and computer monitors with a scenic or gradient can give a Real Estate photo a more polished and professional look.',
                beforeImage: 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                afterImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                price: 5
            }
        ]
    }
];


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
