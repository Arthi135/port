# Lakshmi Divya Daram - Portfolio - Development Guidelines

## Project Overview
Modern React portfolio website with dark purple theme, featuring sections for about, skills, projects, education, certifications, and contact.

## Technology Stack
- **Frontend**: React 18.2.0
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3.3.0
- **Node**: 16+ recommended

## File Structure
```
src/
├── components/
│   ├── Navigation.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Education.jsx
│   ├── Certifications.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization Checklist

- [ ] Update profile information in Hero.jsx
- [ ] Add profile image (replace "BA" initials)
- [ ] Update About section with your bio
- [ ] Customize Skills categories and list
- [ ] Add your projects in Projects.jsx
- [ ] Update Education details
- [ ] Add your certifications
- [ ] Configure Contact form email service
- [ ] Update social media links
- [ ] Deploy to Netlify/Vercel

## Development Commands

```bash
npm run dev      # Start development server on localhost:3000
npm run build    # Build for production
npm run preview  # Preview production build
```

## Key Sections to Customize

### Hero Section
- File: `src/components/Hero.jsx`
- Update: Name, bio, social links, profile image

### About Section
- File: `src/components/About.jsx`
- Update: Bio text, statistics

### Skills
- File: `src/components/Skills.jsx`
- Add/remove skill categories

### Projects
- File: `src/components/Projects.jsx`
- Add your project details and links

### Contact Form
- File: `src/components/Contact.jsx`
- Integrate with your email service (Formspree, EmailJS, etc.)

## Deployment

Ready to deploy on:
- Netlify (auto-detect, just connect repo)
- Vercel (auto-detect, just connect repo)
- GitHub Pages (requires build step)

## Notes

- All components use Tailwind CSS for styling
- Smooth scroll behavior enabled globally
- Mobile responsive using grid and flexbox
- Custom scrollbar styling included
- Glass-morphism effects throughout the design
