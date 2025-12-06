# Personal Portfolio Website

A modern, responsive personal portfolio website built with Bootstrap 5, featuring all sections for professional showcase.

## Features

### Pages Included

1. **Home Page** (`index.html`)
   - Hero section with professional introduction
   - Career mission and vision
   - Services overview
   - Client feedback/testimonials

2. **About Page** (`about.html`)
   - Personal biography section
   - Skills with progress bars
   - Existing client logos
   - Professional expertise

3. **Portfolio Page** (`portfolio.html`)
   - Personal information
   - Education history
   - Special skills and certifications
   - Professional training courses
   - Work experience timeline

4. **Services Page** (`service.html`)
   - All services in grid layout
   - Service descriptions
   - Client testimonials
   - Pricing packages

5. **Contact Page** (`contact.html`)
   - Direct contact information
   - Complete contact form with validation
   - Google Maps integration
   - Business hours and location

## Project Structure

```
Portfolio Site/
├── index.html              # Home page
├── about.html              # About page
├── portfolio.html          # Portfolio page
├── service.html            # Services page
├── contact.html            # Contact page
└── assets/
    ├── style.css           # Custom CSS styling
    └── script.js           # Custom JavaScript functionality
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Responsive styling with custom animations
- **Bootstrap 5** - Responsive framework
- **JavaScript (Vanilla)** - Form validation and interactions
- **Font Awesome 6** - Icons
- **Google Maps API** - Location display

## Features Implemented

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop views
- Hamburger menu for mobile navigation

### Interactive Elements
- Smooth scrolling navigation
- Form validation with error messages
- Hover effects on cards and buttons
- Active navigation links
- Animated progress bars
- Timeline layout for work experience

### Contact Form Validation
- Required field validation
- Email format validation
- Terms and conditions checkbox
- Success/error messages
- Form reset after submission

### Accessibility
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast compliance

## How to Use

### Local Setup

1. **Extract the files** to your desired location
2. **Open a web browser** and navigate to the folder
3. **Open `index.html`** by double-clicking it or using "Open with" browser option
4. **Alternatively**, use a local server:
   - Python: `python -m http.server 8000` (Python 3)
   - Node.js: `npx http-server`
   - VS Code: Use "Live Server" extension

### Customization

#### Change Personal Information
Edit the content in all HTML files:
- Replace placeholder names and text
- Update contact information in `contact.html`
- Add your actual images instead of placeholders

#### Modify Colors
Edit CSS variables in `assets/style.css`:
```css
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    /* ... other colors ... */
}
```

#### Add Google Maps
Replace the embedded iframe in `contact.html` with your actual location:
1. Go to Google Maps
2. Find your location
3. Click "Share" and get the embed code
4. Replace the existing iframe

#### Update Services and Packages
Modify the services grid in `service.html` and pricing packages

#### Add Portfolio Projects
Expand the portfolio section in `portfolio.html` with actual projects

## Form Submission

Currently, the contact form shows a success message but does NOT actually send emails. To make it functional:

### Option 1: Using a Backend Service
```javascript
// In assets/script.js, modify the submitForm function to use:
fetch('your-backend-url/send-email', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        fullName, email, subject, message
    })
})
```

### Option 2: Using FormSubmit.co (Free Service)
Change the form tag in `contact.html`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" id="contactForm">
```

### Option 3: Using Formspree
1. Go to [Formspree](https://formspree.io/)
2. Create a new form
3. Get your form ID
4. Update the form action in `contact.html`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Minified Bootstrap CSS and JS from CDN
- Optimized images (use placeholder service)
- CSS organized in single file
- JavaScript organized for efficiency

## SEO Optimization

- Semantic HTML structure
- Meta tags for viewport and charset
- Descriptive page titles
- Alt text for images (to be added)
- Structured heading hierarchy

## Files Description

| File | Purpose |
|------|---------|
| `index.html` | Home page with hero and services |
| `about.html` | About page with biography and skills |
| `portfolio.html` | Portfolio page with experience and education |
| `service.html` | Services page with pricing |
| `contact.html` | Contact page with form and map |
| `assets/style.css` | All custom styling and animations |
| `assets/script.js` | Form validation and interactions |

## Customization Tips

1. **Replace placeholder images** with your own:
   - Profile photos
   - Client logos
   - Project screenshots

2. **Update content** with your actual information:
   - Name and contact details
   - Education and experience
   - Services offered
   - Testimonials

3. **Add social media links** in the footer

4. **Configure Google Maps** with your actual location

5. **Set up email forwarding** for the contact form

## Troubleshooting

### Images Not Showing
- The website uses placeholder images by default
- Replace `src="https://via.placeholder.com/..."` with your own image URLs

### Form Not Working
- Currently simulated. Need backend integration for email sending
- Use FormSubmit.co or similar service

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Check Bootstrap CDN is loading
- Verify internet connection for CDN resources

### Navigation Not Working
- Ensure all HTML files are in the same directory
- Check file names match exactly (case-sensitive on some systems)

## License

This template is free to use and modify for personal or commercial projects.

## Support

For issues or questions:
1. Check the customization section above
2. Review the HTML structure in each page
3. Inspect the CSS in `assets/style.css`
4. Check browser console for JavaScript errors (F12)

## Future Enhancements

- Add blog section
- Implement backend for form submission
- Add dark mode toggle
- Create admin panel
- Add multilingual support
- Implement email notifications
- Add portfolio filtering

---

**Version:** 1.0  
**Last Updated:** December 6, 2025  
**Created with:** Bootstrap 5, HTML5, CSS3, Vanilla JavaScript
