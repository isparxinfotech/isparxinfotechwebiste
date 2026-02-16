# STEP-BY-STEP SETUP GUIDE

Follow these exact steps to get your website running:

## STEP 1: Install Node.js

1. Go to https://nodejs.org/
2. Download the LTS version (18.x or higher)
3. Run the installer
4. Verify installation by opening terminal/command prompt and typing:
   ```
   node --version
   npm --version
   ```

## STEP 2: Extract Project Files

1. Extract the project folder to your desired location
2. Open terminal/command prompt
3. Navigate to the project folder:
   ```
   cd path/to/it-company-website
   ```

## STEP 3: Install Dependencies

Run this command in the project folder:
```bash
npm install
```

Wait for installation to complete (may take 2-5 minutes).

## STEP 4: Start Development Server

Run this command:
```bash
npm run dev
```

You should see output like:
```
  ▲ Next.js 14.1.0
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

## STEP 5: Open in Browser

1. Open your web browser
2. Go to: http://localhost:3000
3. Your website should now be running!

## STEP 6: Customize Content

### Replace Company Name:
1. Open `components/Navbar.tsx`
2. Find "NexaTech" and replace with your company name
3. Do the same in `components/Footer.tsx`

### Update Contact Information:
1. Open `app/contact/page.tsx`
2. Update email, phone, and address
3. Update the same info in `components/Footer.tsx`

### Modify Homepage Content:
1. Open `app/page.tsx`
2. Update:
   - Hero section text
   - Client logos (around line 18)
   - Solutions (around line 25)
   - Team members (around line 60)
   - FAQ questions (around line 70)

### Update About Page:
1. Open `app/about/page.tsx`
2. Modify company story and timeline

### Update Services:
1. Open `app/services/page.tsx`
2. Add/remove services as needed

### Update Products:
1. Open `app/products/page.tsx`
2. Modify product details, features, pricing

### Update Job Listings:
1. Open `app/career/page.tsx`
2. Update job openings and benefits

## STEP 7: Customize Colors (Optional)

### Change Brand Colors:
1. Open `tailwind.config.js`
2. Modify the `colors` section
3. Save and the colors will update automatically

### Change Gradients:
1. Open `app/globals.css`
2. Find the `:root` section
3. Update gradient colors

## STEP 8: Build for Production

When ready to deploy:

```bash
npm run build
```

Then start production server:
```bash
npm run start
```

## STEP 9: Deploy to Vercel (Easiest)

1. Create account at https://vercel.com
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Run in project folder:
   ```bash
   vercel
   ```
4. Follow the prompts
5. Your site will be live in minutes!

### Alternative: Deploy to Netlify

1. Create account at https://netlify.com
2. Drag and drop your project folder
3. Build command: `npm run build`
4. Publish directory: `.next`

## COMMON ISSUES & SOLUTIONS

### Issue: "npm command not found"
Solution: Install Node.js (see Step 1)

### Issue: Port 3000 already in use
Solution: Either:
- Stop other app using port 3000
- Or run on different port: `npm run dev -- -p 3001`

### Issue: Blank page or errors
Solution:
1. Stop the server (Ctrl+C)
2. Delete `.next` folder
3. Run `npm run dev` again

### Issue: Styles not updating
Solution:
1. Stop the server (Ctrl+C)
2. Run `npm run dev` again
3. Hard refresh browser (Ctrl+Shift+R)

## QUICK REFERENCE COMMANDS

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for code issues
npm run lint
```

## FILE EDITING GUIDE

### Where to Edit What:

**Navigation Menu:**
- File: `components/Navbar.tsx`
- Edit: Lines 25-32 (navItems array)

**Footer:**
- File: `components/Footer.tsx`
- Edit: Contact info, social links

**Homepage:**
- File: `app/page.tsx`
- Sections: Hero, About, Clients, Solutions, Products, Team, FAQ

**About Page:**
- File: `app/about/page.tsx`
- Content: Story, values, timeline

**Services:**
- File: `app/services/page.tsx`
- Content: Service list, process steps

**Products:**
- File: `app/products/page.tsx`
- Content: Product details, features, pricing

**Career:**
- File: `app/career/page.tsx`
- Content: Job listings, benefits

**Contact:**
- File: `app/contact/page.tsx`
- Content: Form, contact info, offices

**Global Styles:**
- File: `app/globals.css`
- Edit: Colors, animations, effects

**Site Title & SEO:**
- File: `app/layout.tsx`
- Edit: Metadata

## HELPFUL TIPS

1. **Save frequently** - Changes auto-reload in browser
2. **Use VS Code** - Best editor for this project
3. **Keep terminal open** - See any error messages
4. **Test on mobile** - Use browser dev tools (F12)
5. **Backup before major changes** - Copy project folder

## NEXT STEPS AFTER SETUP

1. Replace all "NexaTech" with your company name
2. Update all contact information
3. Replace dummy content with real content
4. Add your logo (create proper logo image)
5. Add real client logos
6. Add team photos
7. Customize colors to match brand
8. Test on different devices
9. Deploy to production
10. Set up domain name

## NEED HELP?

- Check README.md for detailed documentation
- Search error messages online
- Check Next.js documentation: https://nextjs.org/docs
- Check Tailwind CSS docs: https://tailwindcss.com/docs

---

You're all set! Start customizing and building your amazing website! 🚀
