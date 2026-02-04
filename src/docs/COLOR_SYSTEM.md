# Color System Guide

## Overview

The color system is organized into 6 categories with shades from 50 (lightest) to 900 (darkest):

- **main**: Primary brand colors
- **tutor**: Tutor-specific colors (Teal/Green)
- **admin**: Admin-specific colors (Purple)
- **student**: Student-specific colors (Coral/Salmon)
- **parent**: Parent-specific colors (Blue)
- **accent**: Accent colors (Orange/Amber)
- **neutral**: Neutral/Gray colors

## Usage in Tailwind Classes

You can now use colors like `admin-100`, `tutor-500`, `student-300`, etc. in your Tailwind classes:

```jsx
// Background colors
<div className="bg-admin-100">...</div>
<div className="bg-tutor-500">...</div>
<div className="bg-student-300">...</div>

// Text colors
<p className="text-admin-500">...</p>
<p className="text-tutor-700">...</p>

// Border colors
<div className="border-2 border-admin-500">...</div>
<div className="border-tutor-500">...</div>

// Any Tailwind color utility
<button className="bg-admin-500 hover:bg-admin-600 text-white">
  Button
</button>
```

## Usage in JavaScript

Import the color system in your components:

```jsx
import { colorSystem, getColor } from '../../styles/colorSystem';

// Access colors directly
const adminPrimary = colorSystem.admin[500]; // '#59528C'
const tutorPrimary = colorSystem.tutor[500]; // '#6AA195'

// Or use the helper function
const color = getColor('admin', 500); // '#59528C'
```

## Color Reference

### Main Colors
- `main-50` to `main-900` - Primary brand colors

### Tutor Colors (Teal/Green)
- `tutor-50` to `tutor-900`
- Base: `tutor-500` = `#6AA195` (used for tutor payout cards)

### Admin Colors (Purple)
- `admin-50` to `admin-900`
- Base: `admin-500` = `#59528C` (current primary purple)

### Student Colors (Coral/Salmon)
- `student-50` to `student-900`
- Base: `student-500` = `#CF7E6B` (used for student payout cards)

### Parent Colors (Blue)
- `parent-50` to `parent-900`
- Base: `parent-500` = `#417DB4`

### Accent Colors (Orange/Amber)
- `accent-50` to `accent-900`
- Base: `accent-500` = `#FFB441`

### Neutral Colors (Gray)
- `neutral-50` to `neutral-900`
- `neutral-200` = `#EDEDED` (payout card background)
- `neutral-500` = `#C6C6C6` (borders)
- `neutral-700` = `#858789` (text gray)
- `neutral-900` = `#0D131C` (dark text)

## Examples

### Payout Cards
```jsx
// Tutor payout card
<div className="border-2 border-tutor-500 bg-neutral-200">
  ...
</div>

// Student payout card
<div className="border-2 border-student-500 bg-neutral-200">
  ...
</div>
```

### Buttons
```jsx
<button className="bg-admin-500 hover:bg-admin-600 text-white">
  Admin Button
</button>

<button className="bg-tutor-500 hover:bg-tutor-600 text-white">
  Tutor Button
</button>
```

### Text
```jsx
<h1 className="text-admin-500">Admin Heading</h1>
<p className="text-neutral-700">Gray text</p>
<span className="text-tutor-600">Tutor text</span>
```

## Migration from Old Colors

The old color system is still available via `legacyColors` for backward compatibility:

```jsx
import { legacyColors } from '../../styles/colorSystem';

// Old way (still works)
const color = legacyColors.primary; // '#59528C'

// New way (recommended)
const color = colorSystem.admin[500]; // '#59528C'
// Or in Tailwind: bg-admin-500
```

## Best Practices

1. **Use Tailwind classes when possible** - They're more performant and easier to maintain
2. **Stick to the 500 shade for primary colors** - This is the base color from your Figma
3. **Use lighter shades (50-300) for backgrounds**
4. **Use darker shades (600-900) for text and emphasis**
5. **Use neutral colors for borders and subtle elements**

## Updating Colors

To update colors, edit `src/styles/colorSystem.js`. The Tailwind theme will automatically pick up the changes through CSS variables defined in `src/styles/tailwind-theme.css`.
