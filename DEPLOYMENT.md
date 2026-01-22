# Hasio Web - Deployment Guide

## Quick Deploy

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
npm run build
vercel --prod
```

3. Add environment variables in Vercel dashboard:
   - `VITE_CONVEX_URL`
   - `VITE_CLERK_PUBLISHABLE_KEY` (optional)

### Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

3. Add environment variables in Netlify dashboard

### Custom Server (Apache/Nginx)

1. Build the project:
```bash
npm run build
```

2. Copy `dist/` folder contents to your web server root

3. Configure web server for SPA routing:

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

**Apache (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Important: Privacy Policy URL

The privacy policy **MUST** be accessible at:
- `https://hasio.xyz/privacy-policy.html`

This is required for Google Play Store submission. Ensure your domain configuration serves the privacy policy at this exact URL.

## Post-Deployment Checklist

- [ ] Privacy policy accessible at `/privacy-policy`
- [ ] All routes working (test navigation)
- [ ] Language switcher works (EN/AR)
- [ ] RTL layout works for Arabic
- [ ] Convex backend connected
- [ ] Environment variables configured
- [ ] Mobile responsive (test on devices)
- [ ] SEO meta tags present
- [ ] Performance optimized (check Lighthouse score)

## Environment Variables

Required:
- `VITE_CONVEX_URL` - Your Convex deployment URL

Optional:
- `VITE_CLERK_PUBLISHABLE_KEY` - For optional web authentication

## Performance Optimization

The built site is already optimized with:
- Code splitting
- Lazy loading
- Optimized images
- Minified assets
- Tree-shaking

Target Lighthouse scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain: `hasio.xyz`
3. Add DNS records as instructed

### Netlify
1. Go to Site Settings → Domain management
2. Add custom domain
3. Configure DNS

## SSL Certificate

Both Vercel and Netlify provide automatic HTTPS. For custom servers, use Let's Encrypt:

```bash
certbot --nginx -d hasio.xyz -d www.hasio.xyz
```

## Monitoring

Recommended tools:
- **Vercel Analytics** (if using Vercel)
- **Google Analytics** (add to index.html)
- **Sentry** (for error tracking)
- **LogRocket** (for session replay)

## Troubleshooting

### Build Fails

Check:
1. Node.js version (18+)
2. Environment variables set
3. Dependencies installed (`npm install`)
4. No TypeScript errors (`npm run build`)

### Routes Don't Work

Ensure SPA routing is configured on your server (see above).

### Convex Connection Fails

1. Check `VITE_CONVEX_URL` is correct
2. Verify Convex deployment is active
3. Check browser console for errors

### Arabic/RTL Not Working

1. Verify fonts are loading (check Network tab)
2. Check language switcher functionality
3. Ensure `dir="rtl"` attribute is applied

## Support

For deployment issues:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Convex: https://docs.convex.dev

© 2026 Hasio
