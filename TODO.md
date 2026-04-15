# URL Shortener - TODO

A prioritized list of potential features and improvements for the URL Shortener application.

---

## Quick Wins

### Custom Short Codes
- Allow users to choose their own short code alias
- **Effort**: Medium
- **Priority**: Medium

### URL Expiration
- Add optional expiry date for URLs
- Auto-delete expired URLs
- **Effort**: Low
- **Priority**: Low

### QR Code Generation
- Generate QR codes for shortened URLs
- Display QR code in dashboard
- **Effort**: Low
- **Priority**: Low

### Better UI/UX
- Improve styling
- Better mobile responsiveness
- Loading states and animations
- **Effort**: Medium
- **Priority**: Medium

---

## Backend Improvements

### Click Analytics
- Track location (country/city)
- Track device type (mobile/desktop)
- Track referrer source
- Display analytics in dashboard
- **Effort**: Medium
- **Priority**: Medium

### Bulk URL Creation
- Create multiple URLs at once
- Paste list of URLs
- **Effort**: Low
- **Priority**: Low

### URL Preview
- Show preview page before redirecting
- Display target URL safely
- "Redirecting in X seconds" message
- **Effort**: Low
- **Priority**: Low

---

## Production Enhancements

### Unit Tests
- Add Jest tests for API routes
- Test auth, URLs, validation
- CI/CD integration
- **Effort**: Medium
- **Priority**: High

### Email Verification
- Verify email on registration
- Send verification link
- **Effort**: Medium
- **Priority**: Medium

### Password Reset
- Allow password reset via email
- Forgot password flow
- **Effort**: Medium
- **Priority**: Medium

### Per-user Rate Limits
- Different limits for logged-in users
- Higher limits for premium users
- **Effort**: Low
- **Priority**: Low

---

## Monitoring

### Error Tracking (Sentry)
- Track production errors
- Stack traces
- User context
- **Effort**: Low
- **Priority**: Medium

### Analytics Dashboard
- Charts for clicks over time
- Top URLs
- Daily/weekly/monthly trends
- **Effort**: Medium
- **Priority**: Low

---

## Database Schema Updates

### Add Click Events Collection
```javascript
{
  urlId: ObjectId,
  timestamp: Date,
  country: String,
  city: String,
  device: String,
  browser: String,
  referrer: String,
  ip: String
}
```

### Add URL Expiration
```javascript
{
  expiresAt: Date,  // optional
  expiresAfter: Number  // clicks (optional)
}
```

---

## API Extensions

### New Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/urls/:id/analytics` | Get click analytics for URL |
| GET | `/api/urls/:id/clicks` | Get detailed click history |
| POST | `/api/urls/bulk` | Bulk create URLs |
| GET | `/api/urls/preview/:shortCode` | Preview URL before redirect |

---

## Security Enhancements

- [x] Rate limiting
- [x] Input validation
- [x] Helmet.js security headers
- [x] CORS configuration
- [x] Error handling middleware
- [x] Health check endpoint
- [x] Database indexes
- [ ] HTTPS enforcement
- [ ] Request logging
- [ ] IP blocklist

---

## Completed Features

- [x] User authentication (JWT)
- [x] URL shortening
- [x] Click tracking
- [x] Dashboard
- [x] Copy to clipboard
- [x] Delete URLs
- [x] Pagination
- [x] Rate limiting
- [x] Input validation
- [x] Health check endpoint
- [x] Graceful shutdown
- [x] Environment variables

---

## Notes

This is a living document. Features can be reprioritized based on user feedback and business needs.