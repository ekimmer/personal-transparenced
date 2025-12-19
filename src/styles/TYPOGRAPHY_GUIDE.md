# Typography & Spacing Guide

This guide shows how to use the custom Tailwind classes based on your Figma design system.

## Font Family

```jsx
// Inter Font (Primary)
<div className="font-tie">Text with Inter font</div>

// Monospace Font
<code className="font-tie-mono">const code = "example";</code>
```

## Typography Scale (from Figma)

### Header Styles

```jsx
{/* Header 1 - 64px */}
<h1 className="text-tie-h1-medium">Header 1 Medium (64px, Medium, -4%)</h1>
<h1 className="text-tie-h1-semibold">Header 1 Semibold (64px, Semibold, -3%)</h1>

{/* Header 2 - 42px */}
<h2 className="text-tie-h2-medium">Header 2 Medium (42px, Medium, -4%)</h2>
<h2 className="text-tie-h2-semibold">Header 2 Semibold (42px, Semibold, -3%)</h2>

{/* Header 3 - 36px */}
<h3 className="text-tie-h3-medium">Header 3 Medium (36px, Medium, -4%)</h3>
<h3 className="text-tie-h3-semibold">Header 3 Semibold (36px, Semibold, -3%)</h3>

{/* Header 4 - 32px */}
<h4 className="text-tie-h4-medium">Header 4 Medium (32px, Medium, -4%)</h4>
<h4 className="text-tie-h4-semibold">Header 4 Semibold (32px, Semibold, -3%)</h4>

{/* Header 5 - 24px */}
<h5 className="text-tie-h5-regular">Header 5 Regular (24px, Regular, -4%)</h5>
<h5 className="text-tie-h5-medium">Header 5 Medium (24px, Medium, -3%)</h5>
```

### Body Styles

```jsx
{/* Body 1 - 18px */}
<p className="text-tie-body1-regular">Body 1 Regular (18px, Regular, -4%)</p>
<p className="text-tie-body1-medium">Body 1 Medium (18px, Medium, -3%)</p>
<p className="text-tie-body1-semibold">Body 1 Semibold (18px, Semibold, -2%)</p>

{/* Body 2 - 16px */}
<p className="text-tie-body2-regular">Body 2 Regular (16px, Regular, -4%)</p>
<p className="text-tie-body2-medium">Body 2 Medium (16px, Medium, -3%)</p>
<p className="text-tie-body2-semibold">Body 2 Semibold (16px, Semibold, -2%)</p>
```

### Detail Styles

```jsx
{/* Detail 1 - 14px */}
<span className="text-tie-detail1-regular">Detail 1 Regular (14px, Regular, -4%)</span>
<span className="text-tie-detail1-medium">Detail 1 Medium (14px, Medium, -3%)</span>
<span className="text-tie-detail1-semibold">Detail 1 Semibold (14px, Semibold, -2%)</span>
```

## Custom Spacing (via CSS Variables)

You can use the custom spacing values in your styles:

```jsx
<div style={{ padding: 'var(--spacing-tie-8)' }}>Content</div>
<div style={{ margin: 'var(--spacing-tie-12)' }}>Content</div>
```

## Examples

### Hero Section

```jsx
<h1 className="font-tie text-tie-h1-semibold">
  Welcome to TransparencEd
</h1>
<p className="font-tie text-tie-body1-regular">
  Your all-in-one tutoring platform
</p>
```

### Card Title

```jsx
<h3 className="font-tie text-tie-h4-semibold">
  Card Title
</h3>
<p className="font-tie text-tie-body2-regular">
  Card description text
</p>
```

### Navigation

```jsx
<nav className="font-tie text-tie-detail1-medium uppercase">
  Navigation Item
</nav>
```

### Section Headers

```jsx
<h2 className="font-tie text-tie-h2-semibold">
  Section Title
</h2>
<p className="font-tie text-tie-body1-regular">
  Section description
</p>
```

## Customizing Values

To update the values to match your Figma design system exactly, edit `src/styles/tailwind-theme.css` and update the CSS variables in the `@theme` block.

## Adding New Font Families

1. Add the font import to your HTML or CSS
2. Add the font family to `tailwind-theme.css`:
   ```css
   --font-family-tie-brand: "YourFontName", sans-serif;
   ```
3. Create a utility class:
   ```css
   .font-tie-brand {
     font-family: var(--font-family-tie-brand);
   }
   ```
4. Use it: `<div className="font-tie-brand">Text</div>`
