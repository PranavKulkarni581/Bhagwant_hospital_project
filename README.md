# Dr Padwal Shri Bhagwant Superspeciality Hospital

A modern, premium, responsive medical website for a multispeciality hospital built with React, Vite, and Tailwind CSS.

## Features

✨ **Modern Design**
- Glass morphism effects with backdrop blur
- Teal and white gradient theme
- Smooth animations and transitions
- Fully responsive layout

🏥 **Hospital Components**
- **Hero Section** - Eye-catching landing with CTA buttons
- **Navbar** - Sticky navigation with mobile menu
- **About Section** - Hospital information and achievements
- **Doctors Section** - Premium doctor cards with ratings
- **Services Grid** - All medical services with icons
- **Hospital Features** - Key facilities showcase
- **Testimonials** - Patient reviews and ratings
- **Appointments** - Booking form with WhatsApp integration
- **Contact Section** - Location, hours, and map integration
- **Footer** - Navigation and social links
- **Floating Buttons** - WhatsApp and Call buttons

## Tech Stack

- **React 18** - UI Framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **React Icons** - Icon library
- **PostCSS & Autoprefixer** - CSS processing

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Navigation bar
│   ├── Hero.jsx             # Landing section
│   ├── About.jsx            # About hospital
│   ├── Doctors.jsx          # Doctor profiles
│   ├── Services.jsx         # Services grid
│   ├── Features.jsx         # Hospital features
│   ├── Testimonials.jsx     # Patient reviews
│   ├── Appointments.jsx     # Appointment form
│   ├── Contact.jsx          # Contact section
│   ├── Footer.jsx           # Footer
│   └── FloatingButtons.jsx  # Floating action buttons
├── App.jsx                  # Main app component
├── index.css               # Global styles
└── main.jsx                # Entry point
```

## Customization

### Colors
Modify the gradient colors in `tailwind.config.js`:
- Primary: Teal (#0f766e)
- Secondary: Teal light (#5eeead4)

### Hospital Information
Update the following in components:
- Doctor names and specializations in `Doctors.jsx`
- Hospital contact details in `Contact.jsx` and `FloatingButtons.jsx`
- Phone number and WhatsApp number throughout components

### Images
Replace emoji placeholders with actual professional medical images:
- Update `<img>` tags in Hero, About, and Doctors components
- Use CDN or local image files

## Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Glass morphism UI with modern effects
- ✅ Smooth scroll navigation
- ✅ SEO-friendly structure
- ✅ Fast loading with Vite
- ✅ Tailwind CSS utility classes
- ✅ WhatsApp integration
- ✅ Contact form
- ✅ Mobile sticky call button
- ✅ Floating WhatsApp button

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized for fast loading
- Image lazy loading ready
- Smooth animations
- Mobile-first responsive design

## License

© 2024 Dr Padwal Shri Bhagwant Superspeciality Hospital. All rights reserved.
