/**
 * Color System
 * 
 * Centralized color palette matching Figma design system
 * 
 * Usage:
 * - In Tailwind: bg-admin-100, text-tutor-300, border-student-200
 * - In JS: colorSystem.admin[100], colorSystem.tutor[300]
 * - In CSS: var(--admin-100), var(--tutor-300)
 */

export const colorSystem = {
    // Blue Colors
    blue: {
        100: '#EFF3F8',
    },

    white: {
        100: '#FFFFFF',
    },

    gray: {
        100: '#858789',
        200: '#C6C6C6',
        300: '#EDEDED',
    },

    // Main Blue Colors
    'main-blue': {
        100: '#DDE4ED',
        200: '#ABBBCF',
        300: '#859FC2',
        400: '#304869',
    },

    // Main Grey Colors
    'main-grey': {
        100: '#EDEDED',
        200: '#C6C6C6',
        300: '#858789',
        400: '#0D131C',
    },

    // Main White
    'main-white': {
        DEFAULT: '#FFFFFF',
    },

    // Admin Colors (Purple theme)
    admin: {
        100: '#E6E4F6',
        200: '#9993C7',
        300: '#59528C',
        400: '#322C5D',
    },

    // Tutor Colors (Teal/Green theme)
    tutor: {
        100: '#E8FEF9',
        200: '#A8D2C9',
        300: '#6AA195',
        400: '#3A6A60',
    },

    // Student Colors (Coral/Salmon theme)
    student: {
        100: '#F4EAE7',
        200: '#E4B8AD',
        300: '#CF7E6B',
        400: '#A74731',
    },

    // Parent Colors (Red/Pink theme)
    parent: {
        100: '#F9E2E2',
        200: '#CC9494',
        300: '#A05858',
        400: '#7C3232',
    },

    // Accent Colors (various)
    accent: {
        purple: '#6C69B4',
        forest: '#59846B',
        sludge: '#7D8F4D',
        umber: '#927E63',
        ice: '#648BA6',
        ocean: '#4571A8',
        lipstick: '#916575',
        blurple: '#8B6498',
    },
};

/**
 * Get color value by category and shade
 * @param {string} category - Color category (admin, tutor, student, parent, etc.)
 * @param {string|number} shade - Shade value (100, 200, 300, 400, or accent name)
 * @returns {string} - Hex color value
 */
export const getColor = (category, shade) => {
    const categoryColors = colorSystem[category];
    if (!categoryColors) return '#000000';

    return categoryColors[shade] || categoryColors[shade.toString()] || '#000000';
};

/**
 * Get Tailwind class name for a color
 * @param {string} category - Color category
 * @param {string|number} shade - Shade value
 * @param {string} type - Tailwind type (bg, text, border, etc.)
 * @returns {string} - Tailwind class name
 */
export const getTailwindClass = (category, shade, type = 'bg') => {
    // Handle accent colors (they use names instead of numbers)
    if (category === 'accent') {
        return `${type}-accent-${shade}`;
    }
    // Handle main-blue and main-grey (they have hyphens)
    if (category === 'main-blue' || category === 'main-grey') {
        return `${type}-${category}-${shade}`;
    }
    return `${type}-${category}-${shade}`;
};

/**
 * Legacy color mappings for backward compatibility
 * Maps old color names to new system
 */
export const legacyColors = {
    primary: colorSystem.admin[300],           // #59528C
    primaryLight: colorSystem.admin[200],      // #9993C7
    primaryDark: colorSystem.admin[400],       // #322C5D
    textDark: colorSystem['main-grey'][400],   // #0D131C
    textGray: colorSystem['main-grey'][300],   // #858789
    borderGray: colorSystem['main-grey'][200], // #C6C6C6
    borderPurple: colorSystem.admin[200],      // #9993C7
    white: '#FFFFFF',
    gray50: colorSystem['main-grey'][100],
    gray100: colorSystem['main-grey'][100],
    // Payout card colors
    tutorPayoutBorder: colorSystem.tutor[300],    // #6AA195
    studentPayoutBorder: colorSystem.student[300], // #CF7E6B
    payoutCardBg: colorSystem['main-grey'][100],   // #EDEDED
};
