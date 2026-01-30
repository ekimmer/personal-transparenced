# Admin Shared Components & Styles

This directory contains reusable components and styles for all admin pages.

## Files Created

### 1. `src/styles/adminStyles.js`
Centralized styling constants and utilities:
- **Color constants**: All admin color values
- **Style classes**: Reusable className strings
- **Helper functions**: `getIconPath()`, `getTabClassName()`, etc.
- **Reusable components**: `ExportDataButton`, `SearchIcon`, `DropdownArrow`

### 2. `src/components/admin/AdminPageHeader.jsx`
Reusable page header component with title and optional right content.

### 3. `src/components/admin/AdminSearchInput.jsx`
Reusable search input with icon.

### 4. `src/components/admin/AdminDropdown.jsx`
Reusable dropdown component with consistent styling.

### 5. `src/components/admin/AdminTabs.jsx`
Reusable tabs component for tab navigation.

### 6. `src/components/admin/AdminStatsCard.jsx`
Reusable stats card component for displaying metrics.

## Usage Examples

### Basic Page Structure
```jsx
import { adminStyles } from '../../styles/adminStyles';
import { AdminPageHeader, AdminSearchInput, ExportDataButton } from '../../components/admin';

function MyAdminPage() {
  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        <AdminPageHeader 
          title="MY PAGE"
          rightContent={<ExportDataButton />}
        />
        {/* Your content */}
      </div>
    </div>
  );
}
```

### Using Search Input
```jsx
import { AdminSearchInput } from '../../components/admin';

const [searchQuery, setSearchQuery] = useState('');

<AdminSearchInput
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  placeholder="Search"
/>
```

### Using Dropdown
```jsx
import { AdminDropdown } from '../../components/admin';

const [isOpen, setIsOpen] = useState(false);
const [value, setValue] = useState('option1');

<AdminDropdown
  value={value}
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' }
  ]}
  onChange={setValue}
  containerClass="my-dropdown-container"
  isOpen={isOpen}
  onToggle={() => setIsOpen(!isOpen)}
/>
```

### Using Tabs
```jsx
import { AdminTabs } from '../../components/admin';

const [selectedTab, setSelectedTab] = useState('TAB1');

<AdminTabs
  tabs={['TAB1', 'TAB2', 'TAB3']}
  selectedTab={selectedTab}
  onTabChange={setSelectedTab}
/>
```

### Using Stats Cards
```jsx
import { AdminStatsCard } from '../../components/admin';

<div className="grid grid-cols-4 gap-4">
  <AdminStatsCard title="Total Revenue" value="$100,000" />
  <AdminStatsCard title="Net Profit" value="$50,000" />
</div>
```

## Benefits

1. **Consistency**: All admin pages use the same styling
2. **Maintainability**: Change styles in one place, updates everywhere
3. **Reusability**: Components can be used across all admin pages
4. **Type Safety**: Clear props and interfaces
5. **DRY Principle**: No code duplication

## Migration Guide

To migrate existing admin pages:

1. Import shared components and styles
2. Replace inline styles with `adminStyles` constants
3. Replace custom components with shared components
4. Remove duplicate `getIconPath` functions
5. Use shared color constants instead of hardcoded colors
