# URL State Management Guide

## Overview

In a full-scale application, the URL should be treated as part of your application state. This enables:
- **Shareable URLs**: Users can bookmark or share specific views
- **Browser Navigation**: Back/forward buttons work correctly
- **Deep Linking**: Direct links to specific states (e.g., filtered lists)
- **State Persistence**: Page refreshes maintain the current view

## What Should Be in the URL

### ✅ **DO Include in URL:**

1. **Filter/Search State**
   - Search queries
   - Filter selections (status, category, date ranges)
   - View preferences (list/grid, sort order)

2. **Pagination**
   - Current page number
   - Items per page
   - Cursor/offset for infinite scroll

3. **View State**
   - Selected tabs
   - Expanded sections
   - Active modals (for deep linking)

4. **Resource Identifiers**
   - Entity IDs (for detail views)
   - Parent/child relationships

5. **User Preferences**
   - View mode (monthly/weekly/daily)
   - Display options

### ❌ **DON'T Include in URL:**

1. **Sensitive Data**
   - Authentication tokens
   - Personal information
   - API keys

2. **Temporary UI State**
   - Loading states
   - Error messages
   - Toast notifications
   - Form validation errors

3. **Large Data Objects**
   - Full form data
   - Large arrays/objects
   - Binary data

4. **Frequently Changing State**
   - Real-time updates
   - Typing indicators
   - Animation states

## Implementation

### Using `useURLState` Hook

```jsx
import { useURLState } from '../../hooks/useURLState';

function AdminPeople() {
  // Single value
  const [searchQuery, setSearchQuery] = useURLState('search', '');
  const [selectedTab, setSelectedTab] = useURLState('tab', 'ALL');
  const [page, setPage] = useURLState('page', 1);
  
  // Use like regular useState
  return (
    <input 
      value={searchQuery} 
      onChange={(e) => setSearchQuery(e.target.value)} 
    />
  );
}
```

### Using `useURLFilters` Hook (Recommended for Admin Pages)

```jsx
import { useURLFilters } from '../../hooks/useURLState';

function AdminBilling() {
  const filters = useURLFilters({
    search: '',
    viewPeriod: 'monthly',
    tab: 'TUTOR_PAYOUTS',
    page: 1,
    limit: 20
  });
  
  // Access values
  console.log(filters.search); // Current search query
  console.log(filters.viewPeriod); // Current view period
  
  // Update values
  filters.setSearch('John Doe');
  filters.setViewPeriod('weekly');
  
  // Clear all filters
  filters.clearAll();
}
```

## Examples for Your Admin Pages

### AdminPeople.jsx

```jsx
import { useURLFilters } from '../../hooks/useURLState';

function AdminPeople() {
  const filters = useURLFilters({
    search: '',
    tab: 'ALL', // ALL, STUDENTS, TUTORS
    selectedStudent: null,
    selectedTutor: null,
    page: 1
  });
  
  // URL will be: /admin/people?search=john&tab=STUDENTS&page=2
  // Shareable and bookmarkable!
}
```

### AdminBilling.jsx

```jsx
import { useURLFilters } from '../../hooks/useURLState';

function AdminBilling() {
  const filters = useURLFilters({
    viewPeriod: 'monthly', // monthly, weekly, daily
    search: '',
    tab: 'TUTOR_PAYOUTS', // TUTOR_PAYOUTS, STUDENT_PAYOUTS
    page: 1,
    dateFrom: null,
    dateTo: null
  });
  
  // URL: /admin/billing?viewPeriod=weekly&tab=STUDENT_PAYOUTS&search=invoice
}
```

### AdminReports.jsx

```jsx
import { useURLFilters } from '../../hooks/useURLState';

function AdminReports() {
  const filters = useURLFilters({
    tab: 'INTELLIGENCE', // INTELLIGENCE, METRICS
    dateRange: '30d', // 7d, 30d, 90d, custom
    dateFrom: null,
    dateTo: null,
    category: 'all'
  });
}
```

### AdminDocuments.jsx

```jsx
import { useURLFilters } from '../../hooks/useURLState';

function AdminDocuments() {
  const filters = useURLFilters({
    search: '',
    fileType: 'all', // all, pdf, doc, image, etc.
    uploadedBy: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
    page: 1
  });
}
```

## Best Practices

### 1. **Keep URLs Clean**
```jsx
// ✅ Good: Short, meaningful keys
?search=john&status=active&page=2

// ❌ Bad: Verbose or unclear
?searchQuery=john&filterStatus=active&currentPageNumber=2
```

### 2. **Use Default Values**
```jsx
// Always provide sensible defaults
const [page, setPage] = useURLState('page', 1);
const [search, setSearch] = useURLState('search', '');
```

### 3. **Handle Edge Cases**
```jsx
// Remove empty/null values from URL
const [search, setSearch] = useURLState('search', '');
// If search is empty, it won't appear in URL
```

### 4. **Sync with API Calls**
```jsx
useEffect(() => {
  // Fetch data based on URL state
  fetchData({
    search: filters.search,
    page: filters.page,
    status: filters.status
  });
}, [filters.search, filters.page, filters.status]);
```

### 5. **Update URL on User Actions**
```jsx
// When user changes filter, update URL immediately
const handleFilterChange = (newFilter) => {
  filters.setStatus(newFilter);
  // URL updates automatically, triggering useEffect above
};
```

## Migration Strategy

### Step 1: Identify State to Move to URL
Look for state that:
- Users might want to bookmark
- Should persist on refresh
- Should be shareable

### Step 2: Replace useState with useURLState
```jsx
// Before
const [search, setSearch] = useState('');

// After
const [search, setSearch] = useURLState('search', '');
```

### Step 3: Test Browser Navigation
- Test back/forward buttons
- Test bookmarking
- Test sharing URLs
- Test page refresh

## Advanced Patterns

### Custom Serialization
```jsx
// For complex objects
const [filters, setFilters] = useURLState('filters', {}, {
  serialize: (value) => {
    // Custom serialization logic
    return JSON.stringify(value);
  },
  deserialize: (str) => {
    // Custom deserialization logic
    return JSON.parse(str);
  }
});
```

### Conditional URL Updates
```jsx
// Only update URL if value is meaningful
const handleSearch = (value) => {
  if (value.length > 2 || value === '') {
    setSearch(value); // Only update URL for meaningful searches
  }
};
```

## Security Considerations

1. **Never put sensitive data in URLs**
   - Tokens, passwords, API keys
   - Personal information

2. **Validate URL parameters**
   ```jsx
   const [page, setPage] = useURLState('page', 1);
   const validPage = Math.max(1, Math.min(page, maxPages));
   ```

3. **Sanitize user input**
   ```jsx
   const [search, setSearch] = useURLState('search', '');
   // Sanitize before using in API calls
   const sanitized = search.trim().slice(0, 100);
   ```

## Performance Considerations

1. **Debounce URL updates** for search inputs
   ```jsx
   const debouncedSetSearch = useMemo(
     () => debounce(setSearch, 300),
     [setSearch]
   );
   ```

2. **Batch multiple updates**
   ```jsx
   // Instead of multiple setSearchParams calls
   filters.setSearch('john');
   filters.setPage(1);
   filters.setStatus('active');
   
   // Use setSearchParams directly for batch updates
   setSearchParams({
     search: 'john',
     page: 1,
     status: 'active'
   });
   ```

## Testing

```jsx
// Test that URL updates correctly
test('updates URL when search changes', () => {
  render(<AdminPeople />);
  const input = screen.getByPlaceholderText('Search');
  fireEvent.change(input, { target: { value: 'john' } });
  expect(window.location.search).toContain('search=john');
});

// Test that page loads with URL params
test('loads with URL parameters', () => {
  window.history.pushState({}, '', '/admin/people?search=john&page=2');
  render(<AdminPeople />);
  expect(screen.getByDisplayValue('john')).toBeInTheDocument();
});
```
