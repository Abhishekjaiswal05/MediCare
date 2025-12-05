/* ============================================
   Hospital Healthcare Website - Main JavaScript
   Enhanced with Multi-Hospital, Multi-Language Support
   ============================================ */

// Current Language
let currentLanguage = localStorage.getItem('language') || 'en';

// Translations
const translations = {
    en: {
        // Navigation
        home: 'Home',
        services: 'Services',
        doctors: 'Doctors',
        hospitals: 'Hospitals',
        booking: 'Booking',
        history: 'History',
        contact: 'Contact',
        login: 'Login',
        logout: 'Logout',
        
        // Hero
        heroTitle: 'Your Health Is Our Top Priority',
        heroSubtitle: 'We provide quality healthcare services with experienced doctors and modern medical equipment. Your well-being is our commitment.',
        bookAppointment: 'Book Appointment',
        ourServices: 'Our Services',
        
        // Emergency
        emergencyTitle: '24/7 Emergency Services',
        emergencyDesc: 'Round the clock emergency care for critical conditions',
        
        // Stats
        happyPatients: 'Happy Patients',
        expertDoctors: 'Expert Doctors',
        departments: 'Departments',
        yearsExperience: 'Years Experience',
        
        // About
        welcomeTitle: 'Welcome to MediCare Hospital',
        welcomeDesc1: 'For over a decade, MediCare Hospital has been a beacon of hope and healing in our community. We combine cutting-edge medical technology with compassionate care.',
        welcomeDesc2: 'Our team of dedicated healthcare professionals works tirelessly to provide comprehensive medical services.',
        emergencyCare: '24/7 Emergency Care',
        modernEquipment: 'Modern Equipment',
        expertSpecialists: 'Expert Specialists',
        affordableCare: 'Affordable Care',
        exploreServices: 'Explore Services',
        
        // Health Tips
        healthTipsTitle: 'Health Tips & Awareness',
        healthTipsSubtitle: 'Stay informed about your health with expert advice',
        tip1Title: 'Regular Health Checkups',
        tip1Desc: 'Get regular health checkups every 6 months to detect any health issues early and maintain good health.',
        tip2Title: 'Stay Hydrated',
        tip2Desc: 'Drink at least 8 glasses of water daily to keep your body hydrated and maintain proper organ function.',
        tip3Title: 'Exercise Daily',
        tip3Desc: 'At least 30 minutes of exercise daily helps maintain healthy weight and reduces risk of chronic diseases.',
        tip4Title: 'Balanced Diet',
        tip4Desc: 'Eat a balanced diet rich in fruits, vegetables, whole grains, and lean proteins for optimal health.',
        
        // Testimonials
        testimonialsTitle: 'What Our Patients Say',
        testimonialsSubtitle: 'Real stories from real patients about their experience',
        
        // Services Page
        servicesPageTitle: 'Our Services',
        servicesPageSubtitle: 'Comprehensive healthcare services for you and your family',
        medicalServicesTitle: 'Medical Services We Offer',
        medicalServicesSubtitle: 'We provide a wide range of medical services to meet all your healthcare needs',
        
        // Doctors Page
        doctorsPageTitle: 'Our Doctors',
        doctorsPageSubtitle: 'Meet our team of experienced medical professionals',
        expertTeamTitle: 'Expert Medical Team',
        expertTeamSubtitle: 'Our doctors are highly qualified specialists dedicated to providing excellent care',
        searchPlaceholder: 'Search by name or specialty...',
        allSpecialties: 'All Specialties',
        
        // Hospitals Page
        hospitalsPageTitle: 'Our Hospitals',
        hospitalsPageSubtitle: 'Choose from our network of world-class hospitals',
        selectHospital: 'Select Hospital',
        viewDetails: 'View Details',
        beds: 'Beds',
        specialties: 'Specialties',
        rating: 'Rating',
        
        // Booking Page
        bookingPageTitle: 'Book Appointment',
        bookingPageSubtitle: 'Schedule your visit with our expert doctors',
        whyChoose: 'Why Choose MediCare?',
        whyChooseDesc: 'Experience world-class healthcare with our team of expert doctors and state-of-the-art facilities.',
        easyBooking: 'Easy online booking',
        flexibleTimes: 'Flexible appointment times',
        expertSpecialistsFeature: 'Expert specialists',
        modernFacilities: 'Modern facilities',
        safeSecure: 'Safe & secure',
        support247: '24/7 Support',
        scheduleAppointment: 'Schedule Your Appointment',
        patientName: 'Patient Name',
        selectHospitalLabel: 'Select Hospital',
        selectDisease: 'Select Health Condition',
        selectService: 'Select Service',
        appointmentDate: 'Appointment Date',
        appointmentTime: 'Preferred Time Slot',
        phoneNumber: 'Phone Number',
        address: 'Address',
        additionalNotes: 'Additional Notes (Optional)',
        bookNow: 'Book Appointment',
        
        // Diseases/Conditions
        selectCondition: 'Select your health condition',
        fever: 'Fever / Cold / Flu',
        headache: 'Headache / Migraine',
        stomachPain: 'Stomach Pain / Digestive Issues',
        chestPain: 'Chest Pain / Heart Problems',
        breathingIssues: 'Breathing Difficulties',
        skinProblems: 'Skin Problems / Allergies',
        jointPain: 'Joint Pain / Arthritis',
        diabetes: 'Diabetes Management',
        bloodPressure: 'Blood Pressure Issues',
        eyeProblems: 'Eye Problems / Vision Issues',
        dentalIssues: 'Dental Problems',
        mentalHealth: 'Mental Health / Stress',
        pregnancy: 'Pregnancy Care',
        childHealth: 'Child Health Issues',
        generalCheckup: 'General Health Checkup',
        other: 'Other',
        
        // Time Slots
        morning: 'Morning',
        afternoon: 'Afternoon',
        evening: 'Evening',
        
        // History Page
        historyPageTitle: 'Booking History',
        historyPageSubtitle: 'View and manage your appointment bookings',
        yourAppointments: 'Your Appointments',
        trackAppointments: 'Track all your past and upcoming appointments',
        noBookings: 'No Bookings Found',
        noBookingsDesc: "You haven't made any appointments yet.",
        hospital: 'Hospital',
        service: 'Service',
        date: 'Date',
        time: 'Time',
        status: 'Status',
        action: 'Action',
        delete: 'Delete',
        
        // Contact Page
        contactPageTitle: 'Contact Us',
        contactPageSubtitle: "We're here to help - reach out to us anytime",
        getInTouch: 'Get In Touch',
        ourLocation: 'Our Location',
        phoneNumberLabel: 'Phone Number',
        emailAddress: 'Email Address',
        workingHours: 'Working Hours',
        sendMessage: 'Send Us a Message',
        yourName: 'Your Name',
        subject: 'Subject',
        message: 'Message',
        send: 'Send Message',
        
        // Auth
        welcomeBack: 'Welcome Back',
        loginSubtitle: 'Login to your account to continue',
        password: 'Password',
        dontHaveAccount: "Don't have an account?",
        registerHere: 'Register here',
        createAccount: 'Create Account',
        createAccountSubtitle: 'Join MediCare for better healthcare',
        fullName: 'Full Name',
        confirmPassword: 'Confirm Password',
        alreadyHaveAccount: 'Already have an account?',
        loginHere: 'Login here',
        
        // Footer
        footerAbout: 'MediCare Hospital is committed to providing exceptional healthcare services to our community. With state-of-the-art facilities and compassionate staff, we ensure every patient receives the care they deserve.',
        quickLinks: 'Quick Links',
        contactInfo: 'Contact Info',
        copyright: '© 2024 MediCare Hospital. All Rights Reserved.',
        
        // Messages
        loginRequired: 'Please login to access this page',
        loginSuccess: 'Login successful',
        logoutSuccess: 'Logged out successfully',
        registerSuccess: 'Registration successful',
        bookingSuccess: 'Appointment booked successfully!',
        deleteSuccess: 'Booking deleted successfully',
        messageSent: 'Message sent successfully! We will get back to you soon.',
        invalidCredentials: 'Invalid email or password',
        emailExists: 'Email already registered',
        
        // Validation
        required: 'This field is required',
        invalidEmail: 'Please enter a valid email',
        invalidPhone: 'Please enter a valid phone number',
        passwordMin: 'Password must be at least 6 characters',
        passwordMatch: 'Passwords do not match',
        nameMin: 'Name must be at least 2 characters'
    },
    hi: {
        // Navigation
        home: 'होम',
        services: 'सेवाएं',
        doctors: 'डॉक्टर',
        hospitals: 'अस्पताल',
        booking: 'अपॉइंटमेंट',
        history: 'इतिहास',
        contact: 'संपर्क',
        login: 'लॉगिन',
        logout: 'लॉगआउट',
        
        // Hero
        heroTitle: 'आपका स्वास्थ्य हमारी प्राथमिकता है',
        heroSubtitle: 'हम अनुभवी डॉक्टरों और आधुनिक चिकित्सा उपकरणों के साथ गुणवत्तापूर्ण स्वास्थ्य सेवाएं प्रदान करते हैं।',
        bookAppointment: 'अपॉइंटमेंट बुक करें',
        ourServices: 'हमारी सेवाएं',
        
        // Emergency
        emergencyTitle: '24/7 आपातकालीन सेवाएं',
        emergencyDesc: 'गंभीर स्थितियों के लिए चौबीसों घंटे आपातकालीन देखभाल',
        
        // Stats
        happyPatients: 'खुश मरीज',
        expertDoctors: 'विशेषज्ञ डॉक्टर',
        departments: 'विभाग',
        yearsExperience: 'वर्षों का अनुभव',
        
        // About
        welcomeTitle: 'मेडीकेयर अस्पताल में आपका स्वागत है',
        welcomeDesc1: 'एक दशक से अधिक समय से, मेडीकेयर अस्पताल हमारे समुदाय में आशा और उपचार का केंद्र रहा है।',
        welcomeDesc2: 'हमारी समर्पित स्वास्थ्य पेशेवरों की टीम व्यापक चिकित्सा सेवाएं प्रदान करने के लिए अथक प्रयास करती है।',
        emergencyCare: '24/7 आपातकालीन देखभाल',
        modernEquipment: 'आधुनिक उपकरण',
        expertSpecialists: 'विशेषज्ञ डॉक्टर',
        affordableCare: 'किफायती देखभाल',
        exploreServices: 'सेवाएं देखें',
        
        // Health Tips
        healthTipsTitle: 'स्वास्थ्य सुझाव और जागरूकता',
        healthTipsSubtitle: 'विशेषज्ञ सलाह के साथ अपने स्वास्थ्य के बारे में जानकारी रखें',
        tip1Title: 'नियमित स्वास्थ्य जांच',
        tip1Desc: 'किसी भी स्वास्थ्य समस्या का जल्दी पता लगाने के लिए हर 6 महीने में नियमित स्वास्थ्य जांच करवाएं।',
        tip2Title: 'हाइड्रेटेड रहें',
        tip2Desc: 'अपने शरीर को हाइड्रेटेड रखने के लिए रोजाना कम से कम 8 गिलास पानी पिएं।',
        tip3Title: 'रोजाना व्यायाम करें',
        tip3Desc: 'रोजाना कम से कम 30 मिनट का व्यायाम स्वस्थ वजन बनाए रखने में मदद करता है।',
        tip4Title: 'संतुलित आहार',
        tip4Desc: 'इष्टतम स्वास्थ्य के लिए फलों, सब्जियों, साबुत अनाज से भरपूर संतुलित आहार लें।',
        
        // Testimonials
        testimonialsTitle: 'हमारे मरीज क्या कहते हैं',
        testimonialsSubtitle: 'मरीजों के वास्तविक अनुभव',
        
        // Services Page
        servicesPageTitle: 'हमारी सेवाएं',
        servicesPageSubtitle: 'आपके और आपके परिवार के लिए व्यापक स्वास्थ्य सेवाएं',
        medicalServicesTitle: 'हम जो चिकित्सा सेवाएं प्रदान करते हैं',
        medicalServicesSubtitle: 'हम आपकी सभी स्वास्थ्य आवश्यकताओं को पूरा करने के लिए विविध चिकित्सा सेवाएं प्रदान करते हैं',
        
        // Doctors Page
        doctorsPageTitle: 'हमारे डॉक्टर',
        doctorsPageSubtitle: 'अनुभवी चिकित्सा पेशेवरों से मिलें',
        expertTeamTitle: 'विशेषज्ञ चिकित्सा टीम',
        expertTeamSubtitle: 'हमारे डॉक्टर उत्कृष्ट देखभाल प्रदान करने के लिए समर्पित हैं',
        searchPlaceholder: 'नाम या विशेषता से खोजें...',
        allSpecialties: 'सभी विशेषताएं',
        
        // Hospitals Page
        hospitalsPageTitle: 'हमारे अस्पताल',
        hospitalsPageSubtitle: 'विश्व स्तरीय अस्पतालों के नेटवर्क से चुनें',
        selectHospital: 'अस्पताल चुनें',
        viewDetails: 'विवरण देखें',
        beds: 'बेड',
        specialties: 'विशेषताएं',
        rating: 'रेटिंग',
        
        // Booking Page
        bookingPageTitle: 'अपॉइंटमेंट बुक करें',
        bookingPageSubtitle: 'हमारे विशेषज्ञ डॉक्टरों के साथ अपनी मुलाकात निर्धारित करें',
        whyChoose: 'मेडीकेयर क्यों चुनें?',
        whyChooseDesc: 'हमारे विशेषज्ञ डॉक्टरों और अत्याधुनिक सुविधाओं के साथ विश्व स्तरीय स्वास्थ्य सेवा का अनुभव करें।',
        easyBooking: 'आसान ऑनलाइन बुकिंग',
        flexibleTimes: 'लचीला अपॉइंटमेंट समय',
        expertSpecialistsFeature: 'विशेषज्ञ डॉक्टर',
        modernFacilities: 'आधुनिक सुविधाएं',
        safeSecure: 'सुरक्षित',
        support247: '24/7 सहायता',
        scheduleAppointment: 'अपना अपॉइंटमेंट निर्धारित करें',
        patientName: 'मरीज का नाम',
        selectHospitalLabel: 'अस्पताल चुनें',
        selectDisease: 'स्वास्थ्य स्थिति चुनें',
        selectService: 'सेवा चुनें',
        appointmentDate: 'अपॉइंटमेंट की तारीख',
        appointmentTime: 'पसंदीदा समय',
        phoneNumber: 'फोन नंबर',
        address: 'पता',
        additionalNotes: 'अतिरिक्त नोट्स (वैकल्पिक)',
        bookNow: 'अपॉइंटमेंट बुक करें',
        
        // Diseases/Conditions
        selectCondition: 'अपनी स्वास्थ्य स्थिति चुनें',
        fever: 'बुखार / सर्दी / फ्लू',
        headache: 'सिरदर्द / माइग्रेन',
        stomachPain: 'पेट दर्द / पाचन समस्याएं',
        chestPain: 'छाती में दर्द / हृदय समस्याएं',
        breathingIssues: 'सांस लेने में कठिनाई',
        skinProblems: 'त्वचा की समस्याएं / एलर्जी',
        jointPain: 'जोड़ों का दर्द / गठिया',
        diabetes: 'मधुमेह प्रबंधन',
        bloodPressure: 'रक्तचाप की समस्याएं',
        eyeProblems: 'आंखों की समस्याएं',
        dentalIssues: 'दांतों की समस्याएं',
        mentalHealth: 'मानसिक स्वास्थ्य / तनाव',
        pregnancy: 'गर्भावस्था देखभाल',
        childHealth: 'बच्चों का स्वास्थ्य',
        generalCheckup: 'सामान्य स्वास्थ्य जांच',
        other: 'अन्य',
        
        // Time Slots
        morning: 'सुबह',
        afternoon: 'दोपहर',
        evening: 'शाम',
        
        // History Page
        historyPageTitle: 'बुकिंग इतिहास',
        historyPageSubtitle: 'अपनी अपॉइंटमेंट बुकिंग देखें और प्रबंधित करें',
        yourAppointments: 'आपकी अपॉइंटमेंट',
        trackAppointments: 'अपनी सभी अपॉइंटमेंट ट्रैक करें',
        noBookings: 'कोई बुकिंग नहीं मिली',
        noBookingsDesc: 'आपने अभी तक कोई अपॉइंटमेंट नहीं बुक किया है।',
        hospital: 'अस्पताल',
        service: 'सेवा',
        date: 'तारीख',
        time: 'समय',
        status: 'स्थिति',
        action: 'कार्रवाई',
        delete: 'हटाएं',
        
        // Contact Page
        contactPageTitle: 'संपर्क करें',
        contactPageSubtitle: 'हम मदद के लिए यहां हैं - कभी भी संपर्क करें',
        getInTouch: 'संपर्क में रहें',
        ourLocation: 'हमारा पता',
        phoneNumberLabel: 'फोन नंबर',
        emailAddress: 'ईमेल पता',
        workingHours: 'कार्य समय',
        sendMessage: 'हमें संदेश भेजें',
        yourName: 'आपका नाम',
        subject: 'विषय',
        message: 'संदेश',
        send: 'संदेश भेजें',
        
        // Auth
        welcomeBack: 'वापस स्वागत है',
        loginSubtitle: 'जारी रखने के लिए अपने खाते में लॉगिन करें',
        password: 'पासवर्ड',
        dontHaveAccount: 'खाता नहीं है?',
        registerHere: 'यहां रजिस्टर करें',
        createAccount: 'खाता बनाएं',
        createAccountSubtitle: 'बेहतर स्वास्थ्य सेवा के लिए मेडीकेयर से जुड़ें',
        fullName: 'पूरा नाम',
        confirmPassword: 'पासवर्ड की पुष्टि करें',
        alreadyHaveAccount: 'पहले से खाता है?',
        loginHere: 'यहां लॉगिन करें',
        
        // Footer
        footerAbout: 'मेडीकेयर अस्पताल हमारे समुदाय को असाधारण स्वास्थ्य सेवाएं प्रदान करने के लिए प्रतिबद्ध है। अत्याधुनिक सुविधाओं और दयालु स्टाफ के साथ, हम सुनिश्चित करते हैं कि हर मरीज को वह देखभाल मिले जिसका वे हकदार हैं।',
        quickLinks: 'त्वरित लिंक',
        contactInfo: 'संपर्क जानकारी',
        copyright: '© 2024 मेडीकेयर अस्पताल। सर्वाधिकार सुरक्षित।',
        
        // Messages
        loginRequired: 'इस पेज को एक्सेस करने के लिए कृपया लॉगिन करें',
        loginSuccess: 'लॉगिन सफल',
        logoutSuccess: 'सफलतापूर्वक लॉगआउट हो गया',
        registerSuccess: 'रजिस्ट्रेशन सफल',
        bookingSuccess: 'अपॉइंटमेंट सफलतापूर्वक बुक हो गई!',
        deleteSuccess: 'बुकिंग सफलतापूर्वक हटा दी गई',
        messageSent: 'संदेश सफलतापूर्वक भेजा गया!',
        invalidCredentials: 'गलत ईमेल या पासवर्ड',
        emailExists: 'ईमेल पहले से पंजीकृत है',
        
        // Validation
        required: 'यह फ़ील्ड आवश्यक है',
        invalidEmail: 'कृपया एक वैध ईमेल दर्ज करें',
        invalidPhone: 'कृपया एक वैध फोन नंबर दर्ज करें',
        passwordMin: 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए',
        passwordMatch: 'पासवर्ड मेल नहीं खाता',
        nameMin: 'नाम कम से कम 2 अक्षर का होना चाहिए'
    }
};

// Hospitals Data
const hospitalsData = [
    {
        id: 1,
        name: 'MediCare Central Hospital',
        nameHi: 'मेडीकेयर सेंट्रल अस्पताल',
        location: 'Downtown Medical District',
        locationHi: 'डाउनटाउन मेडिकल डिस्ट्रिक्ट',
        address: '123 Healthcare Blvd, Medical City, MC 12345',
        addressHi: '123 हेल्थकेयर ब्लवाड, मेडिकल सिटी',
        beds: 500,
        specialties: 15,
        rating: 4.8,
        phone: '1-800-MEDICARE',
        emergency: true,
        facilities: ['ICU', 'NICU', 'Trauma Center', 'Cancer Center'],
        facilitiesHi: ['आईसीयू', 'एनआईसीयू', 'ट्रॉमा सेंटर', 'कैंसर सेंटर']
    },
    {
        id: 2,
        name: 'MediCare Children\'s Hospital',
        nameHi: 'मेडीकेयर बाल चिकित्सालय',
        location: 'North Medical Campus',
        locationHi: 'नॉर्थ मेडिकल कैंपस',
        address: '456 Pediatric Lane, Medical City, MC 12346',
        addressHi: '456 पीडियाट्रिक लेन, मेडिकल सिटी',
        beds: 200,
        specialties: 8,
        rating: 4.9,
        phone: '1-800-CHILDREN',
        emergency: true,
        facilities: ['Pediatric ICU', 'Neonatal Care', 'Child Psychology'],
        facilitiesHi: ['बाल आईसीयू', 'नवजात देखभाल', 'बाल मनोविज्ञान']
    },
    {
        id: 3,
        name: 'MediCare Heart Institute',
        nameHi: 'मेडीकेयर हृदय संस्थान',
        location: 'East Medical Complex',
        locationHi: 'ईस्ट मेडिकल कॉम्प्लेक्स',
        address: '789 Cardiac Avenue, Medical City, MC 12347',
        addressHi: '789 कार्डियक एवेन्यू, मेडिकल सिटी',
        beds: 150,
        specialties: 5,
        rating: 4.9,
        phone: '1-800-HEART',
        emergency: true,
        facilities: ['Cath Lab', 'Cardiac Surgery', 'Rehabilitation'],
        facilitiesHi: ['कैथ लैब', 'हृदय शल्य चिकित्सा', 'पुनर्वास']
    },
    {
        id: 4,
        name: 'MediCare Women\'s Hospital',
        nameHi: 'मेडीकेयर महिला अस्पताल',
        location: 'West Healthcare Park',
        locationHi: 'वेस्ट हेल्थकेयर पार्क',
        address: '321 Women Health Road, Medical City, MC 12348',
        addressHi: '321 महिला स्वास्थ्य रोड, मेडिकल सिटी',
        beds: 180,
        specialties: 6,
        rating: 4.7,
        phone: '1-800-WOMEN',
        emergency: true,
        facilities: ['Maternity', 'Gynecology', 'Fertility Center'],
        facilitiesHi: ['मातृत्व', 'स्त्री रोग', 'प्रजनन केंद्र']
    },
    {
        id: 5,
        name: 'MediCare Orthopedic Center',
        nameHi: 'मेडीकेयर आर्थोपेडिक सेंटर',
        location: 'South Medical Hub',
        locationHi: 'साउथ मेडिकल हब',
        address: '555 Bone & Joint Street, Medical City, MC 12349',
        addressHi: '555 हड्डी और जोड़ स्ट्रीट, मेडिकल सिटी',
        beds: 120,
        specialties: 4,
        rating: 4.6,
        phone: '1-800-ORTHO',
        emergency: false,
        facilities: ['Joint Replacement', 'Sports Medicine', 'Spine Center'],
        facilitiesHi: ['जोड़ प्रत्यारोपण', 'खेल चिकित्सा', 'स्पाइन सेंटर']
    },
    {
        id: 6,
        name: 'MediCare Eye & ENT Hospital',
        nameHi: 'मेडीकेयर नेत्र और ईएनटी अस्पताल',
        location: 'Central Healthcare Zone',
        locationHi: 'सेंट्रल हेल्थकेयर ज़ोन',
        address: '888 Vision Lane, Medical City, MC 12350',
        addressHi: '888 विज़न लेन, मेडिकल सिटी',
        beds: 80,
        specialties: 3,
        rating: 4.8,
        phone: '1-800-VISION',
        emergency: false,
        facilities: ['Lasik', 'Cataract Surgery', 'ENT Surgery'],
        facilitiesHi: ['लेसिक', 'मोतियाबिंद सर्जरी', 'ईएनटी सर्जरी']
    }
];

// Diseases/Conditions Data
const diseasesData = [
    { id: 'fever', en: 'Fever / Cold / Flu', hi: 'बुखार / सर्दी / फ्लू', service: 'General Medicine' },
    { id: 'headache', en: 'Headache / Migraine', hi: 'सिरदर्द / माइग्रेन', service: 'Neurology' },
    { id: 'stomachPain', en: 'Stomach Pain / Digestive Issues', hi: 'पेट दर्द / पाचन समस्याएं', service: 'Gastroenterology' },
    { id: 'chestPain', en: 'Chest Pain / Heart Problems', hi: 'छाती में दर्द / हृदय समस्याएं', service: 'Cardiology' },
    { id: 'breathingIssues', en: 'Breathing Difficulties', hi: 'सांस लेने में कठिनाई', service: 'Pulmonology' },
    { id: 'skinProblems', en: 'Skin Problems / Allergies', hi: 'त्वचा की समस्याएं / एलर्जी', service: 'Dermatology' },
    { id: 'jointPain', en: 'Joint Pain / Arthritis', hi: 'जोड़ों का दर्द / गठिया', service: 'Orthopedics' },
    { id: 'diabetes', en: 'Diabetes Management', hi: 'मधुमेह प्रबंधन', service: 'Endocrinology' },
    { id: 'bloodPressure', en: 'Blood Pressure Issues', hi: 'रक्तचाप की समस्याएं', service: 'Cardiology' },
    { id: 'eyeProblems', en: 'Eye Problems / Vision Issues', hi: 'आंखों की समस्याएं', service: 'Eye Care' },
    { id: 'dentalIssues', en: 'Dental Problems', hi: 'दांतों की समस्याएं', service: 'Dentistry' },
    { id: 'mentalHealth', en: 'Mental Health / Stress', hi: 'मानसिक स्वास्थ्य / तनाव', service: 'Psychiatry' },
    { id: 'pregnancy', en: 'Pregnancy Care', hi: 'गर्भावस्था देखभाल', service: 'Gynecology' },
    { id: 'childHealth', en: 'Child Health Issues', hi: 'बच्चों का स्वास्थ्य', service: 'Pediatrics' },
    { id: 'generalCheckup', en: 'General Health Checkup', hi: 'सामान्य स्वास्थ्य जांच', service: 'General Medicine' },
    { id: 'other', en: 'Other', hi: 'अन्य', service: 'General Medicine' }
];

// Time Slots
const timeSlots = [
    { id: 'morning1', time: '09:00 AM - 10:00 AM', en: '9:00 AM - 10:00 AM (Morning)', hi: '9:00 AM - 10:00 AM (सुबह)' },
    { id: 'morning2', time: '10:00 AM - 11:00 AM', en: '10:00 AM - 11:00 AM (Morning)', hi: '10:00 AM - 11:00 AM (सुबह)' },
    { id: 'morning3', time: '11:00 AM - 12:00 PM', en: '11:00 AM - 12:00 PM (Morning)', hi: '11:00 AM - 12:00 PM (सुबह)' },
    { id: 'afternoon1', time: '12:00 PM - 01:00 PM', en: '12:00 PM - 1:00 PM (Afternoon)', hi: '12:00 PM - 1:00 PM (दोपहर)' },
    { id: 'afternoon2', time: '02:00 PM - 03:00 PM', en: '2:00 PM - 3:00 PM (Afternoon)', hi: '2:00 PM - 3:00 PM (दोपहर)' },
    { id: 'afternoon3', time: '03:00 PM - 04:00 PM', en: '3:00 PM - 4:00 PM (Afternoon)', hi: '3:00 PM - 4:00 PM (दोपहर)' },
    { id: 'evening1', time: '04:00 PM - 05:00 PM', en: '4:00 PM - 5:00 PM (Evening)', hi: '4:00 PM - 5:00 PM (शाम)' },
    { id: 'evening2', time: '05:00 PM - 06:00 PM', en: '5:00 PM - 6:00 PM (Evening)', hi: '5:00 PM - 6:00 PM (शाम)' },
    { id: 'evening3', time: '06:00 PM - 07:00 PM', en: '6:00 PM - 7:00 PM (Evening)', hi: '6:00 PM - 7:00 PM (शाम)' }
];

// Doctors Data
const doctorsData = [
    { id: 1, name: 'Dr. Sarah Johnson', nameHi: 'डॉ. सारा जॉनसन', specialty: 'Cardiology', specialtyHi: 'हृदय रोग', hospital: 1 },
    { id: 2, name: 'Dr. Michael Chen', nameHi: 'डॉ. माइकल चेन', specialty: 'Neurology', specialtyHi: 'न्यूरोलॉजी', hospital: 1 },
    { id: 3, name: 'Dr. Emily Williams', nameHi: 'डॉ. एमिली विलियम्स', specialty: 'Dentistry', specialtyHi: 'दंत चिकित्सा', hospital: 1 },
    { id: 4, name: 'Dr. James Anderson', nameHi: 'डॉ. जेम्स एंडरसन', specialty: 'Orthopedics', specialtyHi: 'आर्थोपेडिक्स', hospital: 5 },
    { id: 5, name: 'Dr. Lisa Brown', nameHi: 'डॉ. लिसा ब्राउन', specialty: 'Gynecology', specialtyHi: 'स्त्री रोग', hospital: 4 },
    { id: 6, name: 'Dr. David Wilson', nameHi: 'डॉ. डेविड विल्सन', specialty: 'Pediatrics', specialtyHi: 'बाल रोग', hospital: 2 },
    { id: 7, name: 'Dr. Jessica Martinez', nameHi: 'डॉ. जेसिका मार्टिनेज', specialty: 'Eye Care', specialtyHi: 'नेत्र देखभाल', hospital: 6 },
    { id: 8, name: 'Dr. Robert Taylor', nameHi: 'डॉ. रॉबर्ट टेलर', specialty: 'Emergency Care', specialtyHi: 'आपातकालीन देखभाल', hospital: 1 },
    { id: 9, name: 'Dr. Amanda Garcia', nameHi: 'डॉ. अमांडा गार्सिया', specialty: 'Cardiology', specialtyHi: 'हृदय रोग', hospital: 3 },
    { id: 10, name: 'Dr. Christopher Lee', nameHi: 'डॉ. क्रिस्टोफर ली', specialty: 'Neurology', specialtyHi: 'न्यूरोलॉजी', hospital: 1 },
    { id: 11, name: 'Dr. Michelle Harris', nameHi: 'डॉ. मिशेल हैरिस', specialty: 'Dermatology', specialtyHi: 'त्वचा रोग', hospital: 1 },
    { id: 12, name: 'Dr. Daniel Thompson', nameHi: 'डॉ. डेनियल थॉम्पसन', specialty: 'Orthopedics', specialtyHi: 'आर्थोपेडिक्स', hospital: 5 }
];

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Initialize Application
function initApp() {
    initNavbar();
    initThemeToggle();
    initLanguageToggle();
    checkAuthStatus();
    initPageSpecificFunctions();
    initAnimations();
    applyTranslations();
}

// Get Translation
function t(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

// Apply Translations
function applyTranslations() {
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[currentLanguage][key]) {
            el.textContent = translations[currentLanguage][key];
        }
    });
    
    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
        const key = el.getAttribute('data-translate-placeholder');
        if (translations[currentLanguage][key]) {
            el.placeholder = translations[currentLanguage][key];
        }
    });
}

// Language Toggle
function initLanguageToggle() {
    const langToggle = document.querySelector('.lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
            localStorage.setItem('language', currentLanguage);
            updateLanguageButton();
            applyTranslations();
            
            // Refresh dynamic content
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            if (currentPage === 'doctors.html') {
                renderDoctors(doctorsData);
            } else if (currentPage === 'hospitals.html') {
                renderHospitals(hospitalsData);
            } else if (currentPage === 'booking.html') {
                populateBookingDropdowns();
            } else if (currentPage === 'history.html') {
                renderBookingHistory();
            }
        });
    }
    updateLanguageButton();
}

function updateLanguageButton() {
    const langToggle = document.querySelector('.lang-toggle');
    if (langToggle) {
        langToggle.innerHTML = currentLanguage === 'en' 
            ? '<i class="fas fa-language"></i> हिंदी' 
            : '<i class="fas fa-language"></i> English';
    }
}

/* ============================================
   Navigation
   ============================================ */
function initNavbar() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   Theme Toggle
   ============================================ */
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

/* ============================================
   Authentication System
   ============================================ */
function checkAuthStatus() {
    const currentUser = getCurrentUser();
    const logoutBtn = document.getElementById('logoutBtn');
    const authLinks = document.querySelectorAll('.auth-required');
    const guestLinks = document.querySelectorAll('.guest-only');

    if (currentUser) {
        if (logoutBtn) {
            logoutBtn.style.display = 'block';
            logoutBtn.addEventListener('click', logout);
        }
        authLinks.forEach(link => link.style.display = 'block');
        guestLinks.forEach(link => link.style.display = 'none');
    } else {
        if (logoutBtn) logoutBtn.style.display = 'none';
        authLinks.forEach(link => link.style.display = 'none');
        guestLinks.forEach(link => link.style.display = 'block');
        
        const protectedPages = ['booking.html', 'history.html'];
        const currentPage = window.location.pathname.split('/').pop();
        if (protectedPages.includes(currentPage)) {
            showToast(t('loginRequired'), 'warning');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        }
    }
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function register(fullName, email, password) {
    const users = getUsers();
    
    if (users.find(u => u.email === email)) {
        return { success: false, message: t('emailExists') };
    }

    const newUser = {
        id: Date.now(),
        fullName,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));

    return { success: true, message: t('registerSuccess') };
}

function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        const { password: _, ...userWithoutPassword } = user;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        return { success: true, message: t('loginSuccess') };
    }

    return { success: false, message: t('invalidCredentials') };
}

function logout() {
    localStorage.removeItem('currentUser');
    showToast(t('logoutSuccess'), 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

/* ============================================
   Form Validation
   ============================================ */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-+()]{10,}$/;
    return re.test(phone);
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('has-error');
    const error = formGroup.querySelector('.error');
    if (error) {
        error.textContent = message;
    }
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('has-error');
}

function clearAllErrors(form) {
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('has-error');
    });
}

/* ============================================
   Page-Specific Functions
   ============================================ */
function initPageSpecificFunctions() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    switch(currentPage) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'login.html':
            initLoginPage();
            break;
        case 'register.html':
            initRegisterPage();
            break;
        case 'doctors.html':
            initDoctorsPage();
            break;
        case 'hospitals.html':
            initHospitalsPage();
            break;
        case 'booking.html':
            initBookingPage();
            break;
        case 'history.html':
            initHistoryPage();
            break;
        case 'contact.html':
            initContactPage();
            break;
    }
}

/* ============================================
   Home Page
   ============================================ */
function initHomePage() {
    initCounters();
    initTestimonialsSlider();
}

function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString() + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        }
    }, stepTime);
}

function initTestimonialsSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (!slides.length) return;

    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    setInterval(nextSlide, 5000);
}

/* ============================================
   Login Page
   ============================================ */
function initLoginPage() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    if (getCurrentUser()) {
        window.location.href = 'index.html';
        return;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        clearAllErrors(form);

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        let isValid = true;

        if (!email) {
            showError(document.getElementById('email'), t('required'));
            isValid = false;
        } else if (!validateEmail(email)) {
            showError(document.getElementById('email'), t('invalidEmail'));
            isValid = false;
        }

        if (!password) {
            showError(document.getElementById('password'), t('required'));
            isValid = false;
        }

        if (isValid) {
            const result = login(email, password);
            if (result.success) {
                showToast(result.message, 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                showToast(result.message, 'error');
            }
        }
    });
}

/* ============================================
   Register Page
   ============================================ */
function initRegisterPage() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    if (getCurrentUser()) {
        window.location.href = 'index.html';
        return;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        clearAllErrors(form);

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        let isValid = true;

        if (!fullName) {
            showError(document.getElementById('fullName'), t('required'));
            isValid = false;
        } else if (fullName.length < 2) {
            showError(document.getElementById('fullName'), t('nameMin'));
            isValid = false;
        }

        if (!email) {
            showError(document.getElementById('email'), t('required'));
            isValid = false;
        } else if (!validateEmail(email)) {
            showError(document.getElementById('email'), t('invalidEmail'));
            isValid = false;
        }

        if (!password) {
            showError(document.getElementById('password'), t('required'));
            isValid = false;
        } else if (password.length < 6) {
            showError(document.getElementById('password'), t('passwordMin'));
            isValid = false;
        }

        if (!confirmPassword) {
            showError(document.getElementById('confirmPassword'), t('required'));
            isValid = false;
        } else if (password !== confirmPassword) {
            showError(document.getElementById('confirmPassword'), t('passwordMatch'));
            isValid = false;
        }

        if (isValid) {
            const result = register(fullName, email, password);
            if (result.success) {
                showToast(result.message, 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                showToast(result.message, 'error');
            }
        }
    });
}

/* ============================================
   Doctors Page
   ============================================ */
function initDoctorsPage() {
    const doctorsGrid = document.getElementById('doctorsGrid');
    const searchInput = document.getElementById('doctorSearch');
    const filterSelect = document.getElementById('specialtyFilter');

    if (!doctorsGrid) return;

    renderDoctors(doctorsData);

    if (searchInput) {
        searchInput.addEventListener('input', filterDoctors);
    }

    if (filterSelect) {
        filterSelect.addEventListener('change', filterDoctors);
    }
}

function renderDoctors(doctors) {
    const doctorsGrid = document.getElementById('doctorsGrid');
    if (!doctorsGrid) return;

    if (doctors.length === 0) {
        doctorsGrid.innerHTML = `
            <div class="no-data" style="grid-column: 1 / -1;">
                <i class="fas fa-user-md"></i>
                <h3>${currentLanguage === 'hi' ? 'कोई डॉक्टर नहीं मिला' : 'No doctors found'}</h3>
                <p>${currentLanguage === 'hi' ? 'अपने खोज मानदंड बदलें' : 'Try adjusting your search criteria'}</p>
            </div>
        `;
        return;
    }

    doctorsGrid.innerHTML = doctors.map(doctor => {
        const hospital = hospitalsData.find(h => h.id === doctor.hospital);
        const hospitalName = currentLanguage === 'hi' ? hospital?.nameHi : hospital?.name;
        return `
        <div class="doctor-card fade-in-up">
            <div class="doctor-image">
                <i class="fas fa-user-md"></i>
            </div>
            <div class="doctor-info">
                <h3>${currentLanguage === 'hi' ? doctor.nameHi : doctor.name}</h3>
                <p class="specialty">${currentLanguage === 'hi' ? doctor.specialtyHi : doctor.specialty}</p>
                <p class="hospital-name"><i class="fas fa-hospital"></i> ${hospitalName || 'MediCare Hospital'}</p>
                <div class="doctor-social">
                    <a href="#"><i class="fab fa-facebook-f"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-linkedin-in"></i></a>
                </div>
            </div>
        </div>
    `}).join('');
}

function filterDoctors() {
    const searchInput = document.getElementById('doctorSearch');
    const filterSelect = document.getElementById('specialtyFilter');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const specialty = filterSelect ? filterSelect.value : '';

    const filtered = doctorsData.filter(doctor => {
        const name = currentLanguage === 'hi' ? doctor.nameHi : doctor.name;
        const spec = currentLanguage === 'hi' ? doctor.specialtyHi : doctor.specialty;
        const matchesSearch = name.toLowerCase().includes(searchTerm) ||
                            spec.toLowerCase().includes(searchTerm);
        const matchesSpecialty = !specialty || doctor.specialty === specialty;
        return matchesSearch && matchesSpecialty;
    });

    renderDoctors(filtered);
}

/* ============================================
   Hospitals Page
   ============================================ */
function initHospitalsPage() {
    renderHospitals(hospitalsData);
}

function renderHospitals(hospitals) {
    const hospitalsGrid = document.getElementById('hospitalsGrid');
    if (!hospitalsGrid) return;

    hospitalsGrid.innerHTML = hospitals.map(hospital => `
        <div class="hospital-card fade-in-up">
            <div class="hospital-image">
                <i class="fas fa-hospital-alt"></i>
                ${hospital.emergency ? `<span class="emergency-badge">${currentLanguage === 'hi' ? '24/7 आपातकालीन' : '24/7 Emergency'}</span>` : ''}
            </div>
            <div class="hospital-info">
                <h3>${currentLanguage === 'hi' ? hospital.nameHi : hospital.name}</h3>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${currentLanguage === 'hi' ? hospital.locationHi : hospital.location}</p>
                <div class="hospital-stats">
                    <div class="stat">
                        <i class="fas fa-bed"></i>
                        <span>${hospital.beds} ${t('beds')}</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-stethoscope"></i>
                        <span>${hospital.specialties} ${t('specialties')}</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-star"></i>
                        <span>${hospital.rating} ${t('rating')}</span>
                    </div>
                </div>
                <div class="hospital-facilities">
                    ${(currentLanguage === 'hi' ? hospital.facilitiesHi : hospital.facilities).map(f => `<span class="facility-tag">${f}</span>`).join('')}
                </div>
                <div class="hospital-actions">
                    <a href="booking.html?hospital=${hospital.id}" class="btn btn-primary">
                        <i class="fas fa-calendar-check"></i> ${t('bookAppointment')}
                    </a>
                    <a href="tel:${hospital.phone}" class="btn btn-secondary">
                        <i class="fas fa-phone"></i> ${currentLanguage === 'hi' ? 'कॉल करें' : 'Call Now'}
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

/* ============================================
   Booking Page
   ============================================ */
function initBookingPage() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    populateBookingDropdowns();

    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    const currentUser = getCurrentUser();
    const patientNameInput = document.getElementById('patientName');
    if (currentUser && patientNameInput) {
        patientNameInput.value = currentUser.fullName;
    }

    // Check for pre-selected hospital from URL
    const urlParams = new URLSearchParams(window.location.search);
    const hospitalId = urlParams.get('hospital');
    if (hospitalId) {
        const hospitalSelect = document.getElementById('hospital');
        if (hospitalSelect) {
            hospitalSelect.value = hospitalId;
        }
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        clearAllErrors(form);

        const patientName = document.getElementById('patientName').value.trim();
        const hospital = document.getElementById('hospital').value;
        const disease = document.getElementById('disease').value;
        const appointmentDate = document.getElementById('appointmentDate').value;
        const appointmentTime = document.getElementById('appointmentTime').value;
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const notes = document.getElementById('notes')?.value.trim() || '';

        let isValid = true;

        if (!patientName) {
            showError(document.getElementById('patientName'), t('required'));
            isValid = false;
        }

        if (!hospital) {
            showError(document.getElementById('hospital'), t('required'));
            isValid = false;
        }

        if (!disease) {
            showError(document.getElementById('disease'), t('required'));
            isValid = false;
        }

        if (!appointmentDate) {
            showError(document.getElementById('appointmentDate'), t('required'));
            isValid = false;
        }

        if (!appointmentTime) {
            showError(document.getElementById('appointmentTime'), t('required'));
            isValid = false;
        }

        if (!phone) {
            showError(document.getElementById('phone'), t('required'));
            isValid = false;
        } else if (!validatePhone(phone)) {
            showError(document.getElementById('phone'), t('invalidPhone'));
            isValid = false;
        }

        if (!address) {
            showError(document.getElementById('address'), t('required'));
            isValid = false;
        }

        if (isValid) {
            const selectedDisease = diseasesData.find(d => d.id === disease);
            const selectedHospital = hospitalsData.find(h => h.id === parseInt(hospital));
            const selectedTime = timeSlots.find(t => t.id === appointmentTime);
            
            const booking = {
                id: Date.now(),
                patientName,
                hospitalId: parseInt(hospital),
                hospitalName: currentLanguage === 'hi' ? selectedHospital?.nameHi : selectedHospital?.name,
                disease: currentLanguage === 'hi' ? selectedDisease?.hi : selectedDisease?.en,
                service: selectedDisease?.service,
                appointmentDate,
                appointmentTime: selectedTime?.time,
                phone,
                address,
                notes,
                status: 'Pending',
                createdAt: new Date().toISOString(),
                userId: getCurrentUser()?.id
            };

            saveBooking(booking);
            showToast(t('bookingSuccess'), 'success');
            
            setTimeout(() => {
                window.location.href = 'history.html';
            }, 1500);
        }
    });
}

function populateBookingDropdowns() {
    // Populate hospitals
    const hospitalSelect = document.getElementById('hospital');
    if (hospitalSelect) {
        hospitalSelect.innerHTML = `<option value="">${currentLanguage === 'hi' ? 'अस्पताल चुनें' : 'Select Hospital'}</option>` +
            hospitalsData.map(h => `<option value="${h.id}">${currentLanguage === 'hi' ? h.nameHi : h.name}</option>`).join('');
    }

    // Populate diseases
    const diseaseSelect = document.getElementById('disease');
    if (diseaseSelect) {
        diseaseSelect.innerHTML = `<option value="">${currentLanguage === 'hi' ? 'स्वास्थ्य स्थिति चुनें' : 'Select Health Condition'}</option>` +
            diseasesData.map(d => `<option value="${d.id}">${currentLanguage === 'hi' ? d.hi : d.en}</option>`).join('');
    }

    // Populate time slots
    const timeSelect = document.getElementById('appointmentTime');
    if (timeSelect) {
        timeSelect.innerHTML = `<option value="">${currentLanguage === 'hi' ? 'समय चुनें' : 'Select Time Slot'}</option>` +
            timeSlots.map(t => `<option value="${t.id}">${currentLanguage === 'hi' ? t.hi : t.en}</option>`).join('');
    }
}

function getBookings() {
    const bookings = localStorage.getItem('bookings');
    return bookings ? JSON.parse(bookings) : [];
}

function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

function deleteBooking(id) {
    let bookings = getBookings();
    bookings = bookings.filter(b => b.id !== id);
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

/* ============================================
   History Page
   ============================================ */
function initHistoryPage() {
    renderBookingHistory();
}

function renderBookingHistory() {
    const tableBody = document.getElementById('bookingTableBody');
    const noDataDiv = document.getElementById('noBookings');
    
    if (!tableBody) return;

    const currentUser = getCurrentUser();
    let bookings = getBookings();
    
    if (currentUser) {
        bookings = bookings.filter(b => b.userId === currentUser.id);
    }

    if (bookings.length === 0) {
        tableBody.parentElement.style.display = 'none';
        if (noDataDiv) noDataDiv.style.display = 'block';
        return;
    }

    tableBody.parentElement.style.display = 'table';
    if (noDataDiv) noDataDiv.style.display = 'none';

    bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    tableBody.innerHTML = bookings.map(booking => `
        <tr>
            <td>${booking.patientName}</td>
            <td>${booking.hospitalName || 'MediCare Hospital'}</td>
            <td>${booking.disease || booking.service}</td>
            <td>${formatDate(booking.appointmentDate)}</td>
            <td>${booking.appointmentTime || '-'}</td>
            <td><span class="badge badge-warning">${booking.status}</span></td>
            <td>
                <button class="btn-delete" onclick="handleDeleteBooking(${booking.id})">
                    <i class="fas fa-trash"></i> ${t('delete')}
                </button>
            </td>
        </tr>
    `).join('');
}

function handleDeleteBooking(id) {
    const confirmMsg = currentLanguage === 'hi' ? 'क्या आप वाकई इस बुकिंग को हटाना चाहते हैं?' : 'Are you sure you want to delete this booking?';
    if (confirm(confirmMsg)) {
        deleteBooking(id);
        showToast(t('deleteSuccess'), 'success');
        renderBookingHistory();
    }
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const locale = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
    return new Date(dateString).toLocaleDateString(locale, options);
}

/* ============================================
   Contact Page
   ============================================ */
function initContactPage() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        clearAllErrors(form);

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        let isValid = true;

        if (!name) {
            showError(document.getElementById('contactName'), t('required'));
            isValid = false;
        }

        if (!email) {
            showError(document.getElementById('contactEmail'), t('required'));
            isValid = false;
        } else if (!validateEmail(email)) {
            showError(document.getElementById('contactEmail'), t('invalidEmail'));
            isValid = false;
        }

        if (!subject) {
            showError(document.getElementById('contactSubject'), t('required'));
            isValid = false;
        }

        if (!message) {
            showError(document.getElementById('contactMessage'), t('required'));
            isValid = false;
        }

        if (isValid) {
            showToast(t('messageSent'), 'success');
            form.reset();
        }
    });
}

/* ============================================
   Toast Notifications
   ============================================ */
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => removeToast(toast));

    setTimeout(() => removeToast(toast), 5000);
}

function removeToast(toast) {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
}

/* ============================================
   Animations
   ============================================ */
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .doctor-card, .hospital-card, .stat-card, .health-tip-card').forEach(el => {
        observer.observe(el);
    });
}

// Make functions available globally
window.handleDeleteBooking = handleDeleteBooking;
