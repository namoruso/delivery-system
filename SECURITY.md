# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability in this project, please report it by emailing the project maintainer. Please do not create public GitHub issues for security vulnerabilities.

## Security Best Practices

### Environment Variables

This project uses environment variables to store sensitive configuration data. **Never commit `.env` files to version control.**

#### Backend Environment Variables

Required variables:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Server port (default: 4000)
- `NODE_ENV`: Environment (development/production)

Optional variables:

- `STRIPE_SECRET_KEY`: Stripe API key for payment processing

#### Frontend & Admin Environment Variables

Required variables:

- `VITE_API_URL`: Backend API endpoint URL

### Authentication & Authorization

- JWT tokens are used for authentication
- Tokens expire after 7 days
- Passwords must be at least 8 characters and contain uppercase, lowercase, and numbers
- Passwords are hashed using bcrypt with a salt factor of 10

### File Upload Security

- Only image files are accepted (JPEG, PNG, GIF, WebP)
- Maximum file size: 5MB
- Files are validated by MIME type

### API Security

- All protected routes require valid JWT token
- Proper HTTP status codes are returned (401 for unauthorized, 400 for bad requests, etc.)
- Input validation on all user inputs
- Error messages don't leak sensitive information

### Database Security

- MongoDB connection uses environment variables
- No credentials are hardcoded in the source code
- Mongoose is used for schema validation

## Security Features Implemented

✅ Environment variable configuration
✅ Password hashing with bcrypt
✅ JWT token authentication with expiration
✅ Input validation and sanitization
✅ File upload restrictions (type and size)
✅ Proper HTTP status codes
✅ Error handling without information leakage
✅ CORS configuration

## Recommendations for Production

1. **Use HTTPS**: Always use HTTPS in production
2. **Rotate Secrets**: Regularly rotate JWT secrets and database passwords
3. **Rate Limiting**: Implement rate limiting on authentication endpoints
4. **Security Headers**: Use helmet.js for security headers
5. **Database Backups**: Regularly backup your MongoDB database
6. **Monitor Logs**: Set up logging and monitoring for suspicious activity
7. **Update Dependencies**: Regularly update npm packages to patch vulnerabilities
8. **Environment Separation**: Use different databases for development and production

## Security Checklist for Deployment

- [ ] All environment variables are set in production
- [ ] `.env` files are not committed to version control
- [ ] Database credentials have been rotated after exposure
- [ ] HTTPS is enabled
- [ ] CORS is configured for production domains only
- [ ] Rate limiting is enabled
- [ ] Security headers are configured
- [ ] Error logging is set up
- [ ] Database backups are automated
- [ ] Dependencies are up to date
