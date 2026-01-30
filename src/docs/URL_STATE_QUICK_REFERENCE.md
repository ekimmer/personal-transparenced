# URL State Management - Quick Reference

## What Information Should Be in URLs?

### ✅ **Include:**
- **Filters & Search**: `?search=john&status=active`
- **Pagination**: `?page=2&limit=20`
- **View Preferences**: `?viewPeriod=weekly&tab=STUDENTS`
- **Sorting**: `?sortBy=name&sortOrder=asc`
- **Selected Items**: `?selectedId=123` (for detail views)
- **Date Ranges**: `?dateFrom=2024-01-01&dateTo=2024-12-31`

### ❌ **Don't Include:**
- Authentication tokens
- Sensitive user data
- Temporary UI state (loading, errors)
- Large data objects
- Real-time updates

## Quick Start

### 1. Import the Hook
```jsx
import { useURLFilters } from '../../hooks/useURLState';
```

### 2. Define Your Filters
```jsx
const filters = useURLFilters({
  search: '',
  status: 'all',
  page: 1,
  tab: 'ALL'
});
```

### 3. Use in Components
```jsx
// Read values
<input value={filters.search} />

// Update values (automatically updates URL)
filters.setSearch('john');
filters.setPage(2);
```

## Common Patterns

### Search Input
```jsx
<AdminSearchInput
  value={filters.search}
  onChange={(e) => filters.setSearch(e.target.value)}
/>
```

### Dropdown
```jsx
<AdminDropdown
  value={filters.viewPeriod}
  options={[...]}
  onChange={filters.setViewPeriod}
/>
```

### Tabs
```jsx
<AdminTabs
  tabs={['TAB1', 'TAB2']}
  selectedTab={filters.tab}
  onTabChange={filters.setTab}
/>
```

### API Calls
```jsx
useEffect(() => {
  fetchData({
    search: filters.search,
    page: filters.page,
    status: filters.status
  });
}, [filters.search, filters.page, filters.status]);
```

## Example URLs

### AdminPeople
```
/admin/people?search=john&tab=STUDENTS&page=2
```

### AdminBilling
```
/admin/billing?viewPeriod=weekly&tab=STUDENT_PAYOUTS&search=invoice
```

### AdminReports
```
/admin/reports?tab=METRICS&dateRange=30d
```

### AdminDocuments
```
/admin/documents?search=contract&fileType=pdf&sortBy=date&sortOrder=desc
```

## Benefits

1. **Shareable**: Users can bookmark or share specific views
2. **Persistent**: State survives page refreshes
3. **Navigable**: Browser back/forward buttons work
4. **Deep Linking**: Direct links to specific states
5. **Better UX**: Professional, polished experience

## Migration Checklist

- [ ] Identify state that should be in URL
- [ ] Replace `useState` with `useURLFilters`
- [ ] Update component to use filter values
- [ ] Test browser navigation (back/forward)
- [ ] Test bookmarking
- [ ] Test page refresh
- [ ] Test sharing URLs
