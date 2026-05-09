# Add Copyright Notice to K-SCOPE

To protect the intellectual property of K-SCOPE, a persistent copyright notice will be added to both the login screen and the main dashboard.

## Proposed Changes

### 1. Update `src/components/auth/Login.tsx`
- Add a professional copyright notice to the `CardFooter`.
- Text: `© {new Date().getFullYear()} K-SCOPE. All rights reserved. Unauthorized copying is prohibited.`

### 2. Update `src/components/layout/Dashboard.tsx`
- Add a copyright notice at the bottom of the sidebar.
- Add a footer to the main content area with the copyright notice.
- Text: `© {new Date().getFullYear()} K-SCOPE. All rights reserved.`

## Verification Plan
1. Check the login screen to see the copyright notice.
2. Log in and check the sidebar for the copyright notice.
3. Check the main content area footer for the copyright notice.
