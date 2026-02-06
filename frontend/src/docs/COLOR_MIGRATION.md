# Color Migration Guide

## ✅ Completed Migrations

All legacy hardcoded hex colors have been replaced with the new color system classes.

### Color Mappings

| Old Hex Color | New Tailwind Class | Usage |
|--------------|-------------------|-------|
| `#59528C` | `admin-300` | Primary admin purple |
| `#322C5D` | `admin-400` | Dark admin purple (buttons, borders) |
| `#9993C7` | `admin-200` | Light admin purple (inactive tabs) |
| `#E6E4F6` | `admin-100` | Lightest admin purple (borders) |
| `#0D131C` | `main-grey-400` | Dark text |
| `#858789` | `main-grey-300` | Gray text |
| `#C6C6C6` | `main-grey-200` | Gray borders |
| `#EDEDED` | `main-grey-100` | Light gray backgrounds |
| `#6AA195` | `tutor-300` | Tutor primary (payout cards) |
| `#CF7E6B` | `student-300` | Student primary (payout cards) |

## Using Colors in Tailwind

### ✅ Works Now

You can now use colors directly in Tailwind classes:

```jsx
// Text colors
<p className="text-main-grey-400">Dark text</p>
<p className="text-admin-300">Admin purple</p>
<p className="text-tutor-300">Tutor teal</p>

// Background colors
<div className="bg-main-grey-100">Light gray background</div>
<div className="bg-admin-400">Dark purple background</div>

// Border colors
<div className="border-2 border-main-grey-200">Gray border</div>
<div className="border-tutor-300">Tutor border</div>

// Any Tailwind utility
<button className="bg-admin-400 hover:bg-admin-300 text-white">
  Button
</button>
```

### Colors with Hyphens

Colors with hyphens like `main-grey-100` work perfectly in Tailwind v4:

```jsx
// ✅ These all work:
<div className="bg-main-grey-100">...</div>
<div className="text-main-grey-400">...</div>
<div className="border-main-grey-200">...</div>
<div className="bg-main-blue-300">...</div>
```

## Updated Files

### ✅ `src/styles/adminStyles.js`
- All hardcoded colors replaced with new classes
- Uses `text-admin-300`, `bg-admin-400`, `border-main-grey-200`, etc.

### ✅ `src/pages/admin/AdminPeople.jsx`
- All color references updated
- Uses new color system throughout

### ✅ `src/pages/admin/AdminReports.jsx`
- Tab colors updated to use `admin-300` and `admin-200`

### ✅ `src/pages/admin/AdminDashboard.jsx`
- All hardcoded colors replaced
- Uses new color system consistently

## How It Works

Tailwind v4 automatically recognizes colors defined in `@theme` with the `--color-{name}` format:

```css
@theme {
  --color-main-grey-100: #EDEDED;
  --color-admin-300: #59528C;
}
```

These become available as:
- `bg-main-grey-100`
- `text-admin-300`
- `border-tutor-300`
- etc.

## Testing

To verify colors are working:

1. Check that classes like `text-main-grey-400` apply correctly
2. Verify hover states work: `hover:bg-admin-300`
3. Test all color utilities: `bg-`, `text-`, `border-`, `ring-`, etc.

## Next Steps

If you find any remaining hardcoded colors, replace them using the mapping table above.
