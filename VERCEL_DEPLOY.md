# Vercel Deployment Guide - Hasio Landing Page

## Step 1: Sign Up / Log In to Vercel

1. Go to https://vercel.com
2. Click "Sign Up" or "Log In"
3. **Sign in with GitHub** (recommended for easy integration)

## Step 2: Import Your GitHub Repository

1. Click **"Add New..."** → **"Project"**
2. In the "Import Git Repository" section:
   - Find **autonomyowner/hasiosit**
   - Click **"Import"**

## Step 3: Configure Project Settings

### Framework Preset
- **Framework Preset:** Vite
- Vercel will auto-detect this ✓

### Root Directory
- **Root Directory:** `./` (default - leave as is)

### Build Settings
Vercel will auto-detect these:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

**✅ DO NOT change these - they are correct!**

## Step 4: Add Environment Variables

Click **"Environment Variables"** and add these:

### Required Variable:

| Name | Value |
|------|-------|
| `VITE_CONVEX_URL` | `https://accurate-herring-114.convex.cloud` |

### Optional Variable (if using Clerk auth):

| Name | Value |
|------|-------|
| `VITE_CLERK_PUBLISHABLE_KEY` | `pk_test_d29ya2luZy1xdWFnZ2EtNDUuY2xlcmsuYWNjb3VudHMuZGV2JA` |

**How to add:**
1. Enter variable name in "Key" field
2. Enter value in "Value" field
3. Click "Add"
4. Repeat for each variable

## Step 5: Deploy

1. Click **"Deploy"**
2. Wait 1-2 minutes for the build to complete
3. You'll see: ✅ **Deployment ready!**

## Step 6: Get Your URL

After deployment, you'll get a URL like:
```
https://hasiosit.vercel.app
```

**Test it immediately:**
- Click the URL
- Check all pages load
- Test language switcher
- Verify privacy policy at `/privacy-policy`

## Step 7: Add Custom Domain (hasio.xyz)

### In Vercel Dashboard:

1. Go to your project
2. Click **"Settings"** → **"Domains"**
3. Click **"Add"**
4. Enter: `hasio.xyz`
5. Click **"Add"**

### Vercel will show DNS records to add:

**Option A: If using Vercel nameservers (recommended):**
- Vercel will give you nameservers
- Go to your domain registrar (GoDaddy, Namecheap, etc.)
- Update nameservers to Vercel's

**Option B: If keeping your current nameservers:**

Add these DNS records at your registrar:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Wait for DNS Propagation (5-30 minutes)

You can check status with:
```
https://dnschecker.org/#A/hasio.xyz
```

## Step 8: Verify Privacy Policy URL

**CRITICAL for Play Store:**

After domain is connected, verify:
```
https://hasio.xyz/privacy-policy.html
```

Should redirect to:
```
https://hasio.xyz/privacy-policy
```

Both URLs should work! ✓

## Step 9: Enable HTTPS (Automatic)

Vercel automatically provisions SSL certificates.
- Wait 1-2 minutes after domain is added
- Your site will be available at `https://hasio.xyz`

## Troubleshooting

### Build Fails

**Check:**
1. Environment variables are set correctly
2. All values are correct (no extra spaces)
3. Build logs for specific errors

**Solution:** Redeploy with correct environment variables

### Domain Not Working

**Check:**
1. DNS records are correct
2. Wait 30 minutes for propagation
3. Clear browser cache
4. Try incognito mode

### Privacy Policy 404

**Check:**
1. Build was successful
2. Routing is configured (automatic with Vite)
3. Try: `/privacy-policy` (without .html)

### Environment Variables Not Working

**Fix:**
1. Go to Settings → Environment Variables
2. Delete and re-add them
3. Redeploy from Deployments tab

## Post-Deployment Checklist

- [ ] Site loads at Vercel URL
- [ ] All pages work (Home, Explore, About, Privacy)
- [ ] Language switcher works (EN ↔ AR)
- [ ] Custom domain added (hasio.xyz)
- [ ] DNS records configured
- [ ] HTTPS is working
- [ ] Privacy policy accessible at both:
  - `https://hasio.xyz/privacy-policy`
  - `https://hasio.xyz/privacy-policy.html`
- [ ] Mobile responsive (test on phone)
- [ ] Convex backend connected (check browser console for errors)

## Automatic Deployments

Now whenever you push to GitHub:
```bash
git add .
git commit -m "Update site"
git push
```

Vercel will automatically:
1. Detect the push
2. Build the site
3. Deploy to production
4. Update https://hasio.xyz

## Performance Optimization

Vercel automatically provides:
- ✓ Global CDN
- ✓ Edge caching
- ✓ Image optimization
- ✓ Automatic compression
- ✓ HTTP/3 support

Your Lighthouse score should be 90+!

## Support & Monitoring

### View Deployments:
Go to your project → "Deployments" to see all builds

### View Logs:
Click any deployment → "Build Logs" or "Function Logs"

### Analytics (optional):
Enable Vercel Analytics in project settings for visitor stats

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Convex Docs: https://docs.convex.dev
- GitHub Issues: https://github.com/autonomyowner/hasiosit/issues

---

## Quick Commands for Updates

```bash
# Navigate to project
cd D:\NASR\hasio\hasio-web

# Make changes to your files...

# Commit and push
git add .
git commit -m "Your update message"
git push

# Vercel will auto-deploy in ~2 minutes!
```

🎉 **Your Hasio landing page is now live on Vercel!**
