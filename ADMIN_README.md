# Admin Dashboard

## Access

The admin dashboard is located at `/admin/login`

Admin credentials are confidential and should only be shared securely with authorized personnel.

## Routes

- `/admin/login` - Admin login page (public)
- `/admin/dashboard` - Admin dashboard (protected)
- `/admin/coupons` - Coupon management (protected)

## Features

✅ Secure JWT-based authentication  
✅ Protected routes with middleware  
✅ Session management with HTTP-only cookies  
✅ Order management dashboard  
✅ Coupon management system  
✅ Real-time statistics  
✅ Logout functionality  

## Security

- All `/admin/*` routes except `/admin/login` are protected
- Sessions expire after 24 hours
- HTTP-only cookies prevent XSS attacks
- Credentials are validated server-side only
- Never share credentials in code or documentation

## Changing Admin Credentials

To change the admin credentials, edit the file:
```
lib/adminAuth.js
```

Update the `ADMIN_CREDENTIALS` object:
```javascript
const ADMIN_CREDENTIALS = {
  email: "your-email@domain.com",
  password: "YourStrongPassword"
};
```

⚠️ **IMPORTANT**: Keep these credentials secret and do not commit them to version control. Consider using environment variables in production.

## JWT Secret

For production, update the `ADMIN_JWT_SECRET` in `.env.local`:
```
ADMIN_JWT_SECRET=your-very-long-random-secret-key
```

Use a strong, random secret key in production.
