# MediCare Hospital Healthcare Website

## Overview
A complete multi-page Hospital Healthcare Website System built with HTML, CSS, and JavaScript. The website features user authentication, multi-hospital selection, bilingual support (English/Hindi), comprehensive disease options, appointment booking with time slots, and responsive design - all using LocalStorage for data persistence.

## Project Structure
```
├── index.html          # Home page with hero, stats, health tips, testimonials
├── services.html       # Medical services listing (12 services)
├── hospitals.html      # Hospital network with 6 hospitals
├── doctors.html        # Searchable doctor directory with hospital affiliations
├── booking.html        # Enhanced appointment booking form
├── history.html        # Booking history table
├── contact.html        # Contact form and info
├── login.html          # User login page
├── register.html       # User registration page
├── style.css           # Main stylesheet with 2000+ lines of responsive design
├── script.js           # JavaScript with all functionality and translations
├── server.py           # Simple Python HTTP server
└── assets/images/      # Image assets directory
    └── logo.png        # Custom MediCare logo
```

## Key Features

### Multi-Hospital Support
- 6 hospitals in the network with detailed information
- Hospital cards show beds, specialties, ratings, and facilities
- Emergency service indicators for 24/7 hospitals
- Direct booking from hospital cards

### Bilingual Support (English/Hindi)
- Language toggle button in navigation
- Complete Hindi translations for all UI elements
- Helps patients who prefer Hindi to navigate and book appointments
- Language preference saved in LocalStorage

### Disease & Condition Selection
- 16+ health conditions/diseases categorized by specialty
- Auto-maps conditions to appropriate medical services
- Covers: Fever, Headache, Stomach Pain, Chest Pain, Breathing Issues, Skin Problems, Joint Pain, Diabetes, Blood Pressure, Eye Problems, Dental Issues, Mental Health, Pregnancy Care, Child Health, General Checkup, and Other

### Time Slot Selection
- 9 time slots from 9 AM to 7 PM
- Morning, Afternoon, and Evening options
- Clear display with period labels

### Authentication System
- LocalStorage-based login/register with session management
- Protected pages (booking, history) require authentication
- Toast notifications for all auth events

### UI/UX Features
- Responsive design for mobile/tablet/desktop
- Dark mode toggle with persistence
- Animated statistics counters
- Testimonials slider
- Health tips section
- Custom generated MediCare logo
- Smooth animations and transitions
- Toast notifications for user feedback

## Running the Project
The website is served using a simple Python HTTP server on port 5000:
```bash
python server.py
```

## Technical Details
- **Frontend**: Pure HTML5, CSS3, JavaScript (Vanilla JS)
- **Icons**: Font Awesome 6.4.0 (CDN)
- **Storage**: Browser LocalStorage for all data persistence
- **Server**: Python http.server with no-cache headers
- **Languages**: English and Hindi with complete translations

## Data Structures

### Hospitals Data
- 6 hospitals with unique IDs, names (EN/HI), locations, beds, specialties, ratings, phone numbers, and facilities

### Diseases Data
- 16 conditions with IDs, English/Hindi labels, and mapped medical services

### Time Slots
- 9 slots with IDs, time strings, and EN/HI labels

### Doctors Data
- 12 doctors with names (EN/HI), specialties (EN/HI), and hospital affiliations

## User Preferences
- Clean, modern hospital theme with blue color palette
- Fully responsive design for mobile/tablet/desktop
- Bilingual support for accessibility
- Smooth animations and transitions
- Form validation with error messages
- Toast notifications for user feedback

## Recent Changes
- Added multi-hospital network (6 hospitals)
- Implemented Hindi language support with toggle
- Enhanced booking form with disease selection and time slots
- Added Health Tips section on home page
- Generated and integrated custom MediCare logo
- Added hospital page with detailed hospital cards
- Updated all pages with language toggle and hospitals link
