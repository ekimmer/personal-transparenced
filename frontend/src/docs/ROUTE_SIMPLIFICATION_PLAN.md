# Route Simplification Plan

## Current Problems

### 1. Route Building Complexity
**Issue**: Routes are built dynamically based on `userRole`, which causes:
- Routes don't exist on page refresh until role loads
- Race condition: routes build before role is loaded from localStorage
- Complex conditional route building logic

### 2. Refresh Issue
**Problem**: On page refresh:
1. `authRole` starts as "unsigned"
2. Routes build with only public routes
3. UserContext loads role from localStorage (async)
4. Routes rebuild, but navigation might have already failed

### 3. Route Structure Question
**Current**: `/parent/dashboard`, `/admin/dashboard`, `/tutor/dashboard`
**Question**: Should these be shared routes?

## Recommended Solution

### Option 1: Always Build All Routes (Simplest Fix)
**Approach**: Build all routes upfront, use middleware to control access

**Pros**:
- Routes always exist (no refresh issues)
- Simpler logic
- No race conditions

**Cons**:
- All route components loaded (but lazy loading helps)
- Slightly larger initial bundle

### Option 2: Shared Routes + Role-Prefixed (Recommended)
**Approach**: 
- Shared routes for common features: `/dashboard`, `/settings`, `/calendar`
- Role-prefixed for unique features: `/admin/approvals`, `/tutor/crm`

**Pros**:
- Cleaner URLs
- Less duplication
- Better UX
- Routes always exist (no refresh issues)

**Cons**:
- Requires migration
- Need to update navigation

## Implementation Plan

### Phase 1: Fix Refresh Issue (Immediate)
1. Build all routes upfront (not just for current role)
2. Use middleware to control access instead of conditional route building
3. Ensure role loads from localStorage before navigation

### Phase 2: Simplify Route Structure
1. Create shared routes section
2. Migrate dashboard, settings, calendar to shared routes
3. Keep role-specific routes for unique features

### Phase 3: Optimize
1. Memoize route building
2. Add route validation
3. Improve error handling

