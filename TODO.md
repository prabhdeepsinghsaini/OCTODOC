# TODO: Fix 401 Unauthorized on /api/v1/user/patient/me

## Steps to Complete:
- [x] Add new middleware `isAuthenticatedUser` in `BACKEND/middlewares/auth.js` to check for either 'adminToken' or 'patientToken'.
- [x] Add new route `/me` in `BACKEND/router/userRouter.js` using the new middleware and `getUserDetails`.
- [x] Update `FRONTEND/src/App.jsx` to fetch `/api/v1/user/me` instead of `/patient/me`.
- [x] Update `FRONTEND/src/components/Navbar.jsx` to make logout role-aware by fetching user details and calling appropriate logout endpoint.
- [x] Test the changes to ensure no 401 errors and logout works for all roles.
