# Admin Dashboard

## Access Credentials

**Default Admin Login:**
- **Email:** `admin@ekotex.com`
- **Password:** `Ekotex@Admin123`

## Routes

- `/admin/login` - Admin login page (public)
- `/admin/dashboard` - Admin dashboard (protected)

## Features

✅ Secure JWT-based authentication  
✅ Protected routes with middleware  
✅ Session management with HTTP-only cookies  
✅ Order management dashboard  
✅ Real-time statistics  
✅ Logout functionality  

## Security

- All `/admin/*` routes except `/admin/login` are protected
- Sessions expire after 24 hours
- HTTP-only cookies prevent XSS attacks
- Credentials are validated server-side only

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

## JWT Secret

For production, update the `ADMIN_JWT_SECRET` in `.env.local`:
```
ADMIN_JWT_SECRET=your-very-long-random-secret-key
```
