// JavaScript for Afaq Educational Website

// DOM Elements
const modal = document.getElementById('enrollment-modal');
const closeBtn = document.querySelector('.close');
const enrollmentForm = document.getElementById('enrollment-form');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const loginBtn = document.querySelector('.btn-login');
const signupBtn = document.querySelector('.btn-signup');

// Translation system
const translations = {
    ar: {
        // Navigation
        home: 'الرئيسية',
        courses: 'الدورات',
        about: 'من نحن',
        blog: 'المدونة',
        contact: 'اتصل بنا',
        login: 'تسجيل الدخول',
        signup: 'إنشاء حساب',
        logout: 'تسجيل الخروج',
        searchPlaceholder: 'البحث في الدورات...',
        
        // Hero Section
        heroTitle: 'شركة أفق',
        heroSubtitle: "شركة رائدة تمكّن المبرمجين من بناء مهارات حقيقية ومشاريع قابلة للتطبيق بسرعة عبر منهج علمي وتطبيقات صناعية، مع بيئة تعلم تشبه واقع العمل ودعم مستمر لرفع جاهزية الطلاب لسوق العمل",
        enrollNow: 'سجل الآن',
        learnMore: 'اعرف المزيد',
        
        // Courses
        featuredCourses: 'الدورات المميزة',
        coursesSubtitle: 'أتقن أحدث التقنيات والمهارات في المجالات المطلوبة',
        viewAllCourses: 'عرض جميع الدورات',
        weeks: 'أسبوع',
        students: 'طالب',
        
        // Course Titles
        webDesign: 'إحتراف تصميم الويب',
        appDevelopment: 'تطوير التطبيقات',
        graphicDesign: 'التصميم الجرافيكي',
        videoEditing: 'تحرير الفيديو',
        digitalMarketing: 'التسويق الرقمي',
        reactDevelopment: 'تطوير React.js',
        
        // Course Descriptions
        webDesignDesc: 'أتقن HTML و CSS و JavaScript لإنشاء مواقع ويب حديثة ومتجاوبة',
        appDevelopmentDesc: 'أنشئ تطبيقات الهاتف المحمول باستخدام Flutter و React Native لنظامي iOS و Android',
        graphicDesignDesc: 'أساسيات Adobe Suite لإنشاء التصاميم والرسوم البصرية المذهلة',
        videoEditingDesc: 'إحتراف Premiere Pro و After Effects للمحتوى الفيديو الاحترافي',
        digitalMarketingDesc: 'SEO، وسائل التواصل الاجتماعي، وإعداد Shopify لنجاح التجارة الإلكترونية',
        reactDevelopmentDesc: 'أنشئ تطبيقات ويب ديناميكية باستخدام React.js و JavaScript الحديث',
        
        // About Section
        aboutTitle: 'عن أفق',
        aboutDesc: 'أفق هي شركة تعليمية رائدة في مجال البرمجة مكرسة لتوسيع آفاقك التقنية.',
        studentsEnrolled: 'طالب مسجل',
        expertInstructors: 'مدرب خبير',
        coursesCount: 'دورات احترافية',
        successRate: 'معدل النجاح',
    
        
        // Testimonials
        testimonialsTitle: 'ماذا يقول طلابنا',
        testimonialText: 'أفق غيرت مسيرتي المهنية. دورة تصميم الويب أعطتني المهارات التي أحتاجها للحصول على وظيفة أحلامي.',
        frontendDeveloper: 'مطور واجهة أمامية',
        
        // Footer
        footerDesc: "ابدأ رحلتك في عالم البرمجة بثقة وطموح لا يحد",
        quickLinks: 'روابط سريعة',
        allRightsReserved: 'جميع الحقوق محفوظة.',
        
        // Courses Page
        allCourses: 'جميع الدورات',
        coursesHeader: 'جميع الدورات',
        coursesSubtitle: 'تعلم أحدث التقنيات والمهارات في المجالات المطلوبة',
        webDesignFilter: 'تصميم الويب',
        appDevelopmentFilter: 'تطوير التطبيقات',
        graphicDesignFilter: 'التصميم الجرافيكي',
        videoEditingFilter: 'تحرير الفيديو',
        digitalMarketingFilter: 'التسويق الرقمي',
        
        // About Page
        aboutUs: 'من نحن',
        aboutHeader: 'تعلم بناء مهارات قابلة للتطبيق بسرعة وكفاءة في سوق العمل الرقمي',
        ourMission: 'مهمتنا',
        aboutDesc1: 'أفق هي شركة تعليمية رائدة في مجال البرمجة مكرسة لتوسيع آفاقك التقنية. نقدم تدريباً شاملاً ومحاضرات تطويرية في المجالات التقنية المتطورة.',
        aboutDesc2: 'مهمتنا هي تمكين الأفراد بالمهارات والمعرفة اللازمة للنجاح في العصر الرقمي. مع مدربين خبراء وتجارب تعليمية عملية، نساعدك في إحتراف أحدث التقنيات وبناء مهنة ناجحة في مجال التكنولوجيا.',
        ourExpertTeam: 'فريقنا الخبير',
        meetProfessionals: 'تعرف على المحترفين وراء نجاح أفق',
        leadWebInstructor: 'مدرب رئيسي لتطوير الويب',
        mobileAppExpert: 'خبيرة تطوير تطبيقات الهاتف',
        graphicDesignSpecialist: 'متخصصة التصميم الجرافيكي',
        
        // Blog Page
        blog: 'المدونة',
        latestArticles: 'أحدث المقالات',
        insightsAndTips: 'رؤى ونصائح من مدربينا الخبراء',
        futureOfWebDev: 'مستقبل تطوير الويب',
        mobileAppBestPractices: 'أفضل ممارسات تطوير تطبيقات الهاتف',
        designPrinciples: 'مبادئ التصميم للمواقع الحديثة',
        byAuthor: 'بقلم',
        readMore: 'اقرأ المزيد',
        exploreTrends: 'اكتشف أحدث اتجاهات تطوير الويب وما سيأتي بعد ذلك في الصناعة...',
        learnBestPractices: 'تعلم أفضل الممارسات الأساسية لإنشاء تطبيقات الهاتف الناجحة...',
        discoverPrinciples: 'اكتشف المبادئ الأساسية للتصميم التي تجعل المواقع جميلة ووظيفية...',
        
        // Contact Page
        contactUs: 'اتصل بنا',
        getInTouch: 'تواصل مع فريقنا لأي استفسارات',
        sendMessage: 'أرسل لنا رسالة',
        fullName: 'الاسم الكامل',
        subject: 'الموضوع',
        message: 'الرسالة',
        sendMessageBtn: 'إرسال الرسالة',
        getInTouchTitle: 'تواصل معنا',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        address: 'العنوان',
        techStreet: '123 شارع التكنولوجيا',
        digitalCity: 'المدينة الرقمية، DC 12345',
        thankYouMessage: 'شكراً لك على رسالتك! سنتواصل معك قريباً.',
        
        // Modal
        enrollInCourse: 'التسجيل في الدورة',
        course: 'الدورة',
        fullName: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        completeEnrollment: 'إكمال التسجيل',
        
        // Messages
        enrollmentSuccess: 'تم التسجيل بنجاح! سنتواصل معك قريباً مع المزيد من التفاصيل.',
        loginSuccess: 'تم تسجيل الدخول بنجاح! مرحباً بك في أفق',
        signupSuccess: 'تم إنشاء الحساب بنجاح! مرحباً بك في أفق',
        logoutSuccess: 'تم تسجيل الخروج بنجاح',
        confirmLogout: 'هل أنت متأكد من تسجيل الخروج؟',
        processing: 'جاري المعالجة...',
        verifying: 'جاري التحقق...',
        creatingAccount: 'جاري إنشاء الحساب...',
        noCoursesFound: 'لم يتم العثور على دورات تطابق بحثك.',
        foundCourses: 'تم العثور على',
        coursesMatching: 'دورة تطابق',
        nameRequired: 'الاسم مطلوب',
        emailRequired: 'البريد الإلكتروني مطلوب',
        validEmail: 'يرجى إدخال عنوان بريد إلكتروني صحيح',
        fillAllFields: 'يرجى ملء جميع الحقول المطلوبة',
        passwordsNotMatch: 'كلمات المرور غير متطابقة',
        enterEmailPassword: 'يرجى إدخال البريد الإلكتروني وكلمة المرور'
    },
    en: {
        // Navigation
        home: 'Home',
        courses: 'Courses',
        about: 'About',
        blog: 'Blog',
        contact: 'Contact',
        login: 'Login',
        signup: 'Sign Up',
        logout: 'Logout',
        searchPlaceholder: 'Search courses...',
        
        // Hero Section
        heroTitle: 'Afaq',
        heroSubtitle: 'A leading educational company that enables programmers to build real skills and projects that are applicable quickly. We integrate a scientific educational methodology with industrial applications, and we provide a supportive learning environment similar to the work environment in global technology companies. Our goal is to raise the students\' readiness for the job market through constantly updated content, practical lessons, and professional support that accompanies their career step by step',
        enrollNow: 'Enroll Now',
        learnMore: 'Learn More',
        
        // Courses
        featuredCourses: 'Featured Courses',
        coursesSubtitle: 'Learn the latest technologies and skills in high-demand fields',
        viewAllCourses: 'View All Courses',
        weeks: 'weeks',
        students: 'students',
        
        // Course Titles
        webDesign: 'Web Design Mastery',
        appDevelopment: 'App Development',
        graphicDesign: 'Graphic Design',
        videoEditing: 'Video Editing',
        digitalMarketing: 'Digital Marketing',
        reactDevelopment: 'React.js Development',
        
        // Course Descriptions
        webDesignDesc: 'Master HTML, CSS, and JavaScript for creating responsive, modern websites',
        appDevelopmentDesc: 'Build mobile apps with Flutter and React Native for iOS and Android',
        graphicDesignDesc: 'Adobe Suite essentials for creating stunning visuals and designs',
        videoEditingDesc: 'Premiere Pro and After Effects mastery for professional video content',
        digitalMarketingDesc: 'SEO, social media, and Shopify setup for e-commerce success',
        reactDevelopmentDesc: 'Build dynamic web applications with React.js and modern JavaScript',
        
        // About Section
        aboutTitle: 'About Afaq',
        aboutDesc: 'Afaq (meaning "Horizons" in Arabic) is a leading educational programming company dedicated to expanding your technical horizons.',
        studentsEnrolled: 'Students Enrolled',
        expertInstructors: 'Expert Instructors',
        successRate: 'Success Rate',
        
        // Testimonials
        testimonialsTitle: 'What Our Students Say',
        testimonialText: 'Afaq transformed my career. The web design course gave me the skills I needed to land my dream job.',
        frontendDeveloper: 'Frontend Developer',
        
        // Footer
        footerDesc: 'Start your journey in the world of programming with confidence and ambition.',
        quickLinks: 'Quick Links',
        allRightsReserved: 'All rights reserved.',
        
        // Courses Page
        allCourses: 'All Courses',
        coursesHeader: 'All Courses',
        coursesSubtitle: 'Learn the latest technologies and skills in high-demand fields',
        webDesignFilter: 'Web Design',
        appDevelopmentFilter: 'App Development',
        graphicDesignFilter: 'Graphic Design',
        videoEditingFilter: 'Video Editing',
        digitalMarketingFilter: 'Digital Marketing',
        
        // About Page
        aboutUs: 'About Us',
        aboutHeader: 'Learn to build skills that are applicable quickly and efficiently in the digital job market',
        ourMission: 'Our Mission',
        aboutDesc1: 'Afaq (meaning "Horizons" in Arabic) is a leading educational programming company dedicated to expanding your technical horizons. We provide comprehensive training and developmental lectures in cutting-edge technical fields.',
        aboutDesc2: 'Our mission is to empower individuals with the skills and knowledge needed to thrive in the digital age. With expert instructors and hands-on learning experiences, we help you master the latest technologies and build a successful career in tech.',
        ourExpertTeam: 'Our Expert Team',
        meetProfessionals: 'Meet the professionals behind Afaq\'s success',
        leadWebInstructor: 'Lead Web Development Instructor',
        mobileAppExpert: 'Mobile App Development Expert',
        graphicDesignSpecialist: 'Graphic Design Specialist',
        
        // Blog Page
        blog: 'Blog',
        latestArticles: 'Latest Articles',
        insightsAndTips: 'Insights and tips from our expert instructors',
        futureOfWebDev: 'The Future of Web Development',
        mobileAppBestPractices: 'Mobile App Development Best Practices',
        designPrinciples: 'Design Principles for Modern Websites',
        byAuthor: 'By',
        readMore: 'Read More',
        exploreTrends: 'Explore the latest trends in web development and what\'s coming next in the industry...',
        learnBestPractices: 'Learn the essential best practices for creating successful mobile applications...',
        discoverPrinciples: 'Discover the fundamental design principles that make websites both beautiful and functional...',
        
        // Contact Page
        contactUs: 'Contact Us',
        getInTouch: 'Get in touch with our team for any inquiries',
        sendMessage: 'Send us a Message',
        fullName: 'Full Name',
        subject: 'Subject',
        message: 'Message',
        sendMessageBtn: 'Send Message',
        getInTouchTitle: 'Get in Touch',
        email: 'Email',
        phone: 'Phone',
        address: 'Address',
        techStreet: '123 Tech Street',
        digitalCity: 'Digital City, DC 12345',
        thankYouMessage: 'Thank you for your message! We will get back to you soon.',
        
        // Modal
        enrollInCourse: 'Enroll in Course',
        course: 'Course',
        fullName: 'Full Name',
        email: 'Email',
        completeEnrollment: 'Complete Enrollment',
        
        // Messages
        enrollmentSuccess: 'Enrollment successful! We will contact you soon with further details.',
        loginSuccess: 'Login successful! Welcome to Afaq',
        signupSuccess: 'Account created successfully! Welcome to Afaq',
        logoutSuccess: 'Logout successful',
        confirmLogout: 'Are you sure you want to logout?',
        processing: 'Processing...',
        verifying: 'Verifying...',
        creatingAccount: 'Creating account...',
        noCoursesFound: 'No courses found matching your search.',
        foundCourses: 'Found',
        coursesMatching: 'course(s) matching',
        nameRequired: 'Name is required',
        emailRequired: 'Email is required',
        validEmail: 'Please enter a valid email address',
        fillAllFields: 'Please fill all required fields',
        passwordsNotMatch: 'Passwords do not match',
        enterEmailPassword: 'Please enter email and password'
    }
};

// Current language
let currentLanguage = 'ar';

// Course data
const courses = [
    {
        id: 1,
        title: translations[currentLanguage].webDesign,
        description: translations[currentLanguage].webDesignDesc,
        duration: '12 ' + translations[currentLanguage].weeks,
        students: '150+ ' + translations[currentLanguage].students,
        price: 299,
        category: 'web-design',
        icon: 'fas fa-code'
    },
    {
        id: 2,
        title: translations[currentLanguage].appDevelopment,
        description: translations[currentLanguage].appDevelopmentDesc,
        duration: '16 ' + translations[currentLanguage].weeks,
        students: '120+ ' + translations[currentLanguage].students,
        price: 399,
        category: 'app-development',
        icon: 'fas fa-mobile-alt'
    },
    {
        id: 3,
        title: translations[currentLanguage].graphicDesign,
        description: translations[currentLanguage].graphicDesignDesc,
        duration: '10 ' + translations[currentLanguage].weeks,
        students: '200+ ' + translations[currentLanguage].students,
        price: 249,
        category: 'graphic-design',
        icon: 'fas fa-palette'
    },
    {
        id: 4,
        title: translations[currentLanguage].videoEditing,
        description: translations[currentLanguage].videoEditingDesc,
        duration: '14 ' + translations[currentLanguage].weeks,
        students: '180+ ' + translations[currentLanguage].students,
        price: 349,
        category: 'video-editing',
        icon: 'fas fa-video'
    },
    {
        id: 5,
        title: translations[currentLanguage].digitalMarketing,
        description: translations[currentLanguage].digitalMarketingDesc,
        duration: '8 ' + translations[currentLanguage].weeks,
        students: '250+ ' + translations[currentLanguage].students,
        price: 199,
        category: 'digital-marketing',
        icon: 'fas fa-chart-line'
    }
];

// Smooth scrolling functions
function scrollToCourses() {
    const coursesSection = document.getElementById('courses');
    coursesSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToAbout() {
    const aboutSection = document.getElementById('about');
    aboutSection.scrollIntoView({ behavior: 'smooth' });
}

// Enrollment modal functions
function enrollCourse(courseName) {
    document.getElementById('course-name').value = courseName;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Search functionality
function searchCourses(query) {
    const filteredCourses = courses.filter(course => 
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.description.toLowerCase().includes(query.toLowerCase()) ||
        course.category.toLowerCase().includes(query.toLowerCase())
    );
    
    // In a real application, this would update the course display
    console.log('Search results:', filteredCourses);
    
    if (filteredCourses.length === 0) {
        alert(translations[currentLanguage].noCoursesFound);
    } else {
        alert(`${translations[currentLanguage].foundCourses} ${filteredCourses.length} ${translations[currentLanguage].coursesMatching} "${query}"`);
    }
}

// Form validation
function validateForm(formData) {
    const errors = [];
    
    if (!formData.get('student-name').trim()) {
        errors.push(translations[currentLanguage].nameRequired);
    }
    
    if (!formData.get('student-email').trim()) {
        errors.push(translations[currentLanguage].emailRequired);
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.get('student-email'))) {
            errors.push(translations[currentLanguage].validEmail);
        }
    }
    
    return errors;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with X button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Handle enrollment form submission
    if (enrollmentForm) {
        enrollmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(enrollmentForm);
            const errors = validateForm(formData);
            
            if (errors.length > 0) {
                alert('Please fix the following errors:\n' + errors.join('\n'));
                return;
            }
            
            // Simulate form submission
            const submitBtn = enrollmentForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = translations[currentLanguage].processing;
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert(translations[currentLanguage].enrollmentSuccess);
                closeModal();
                enrollmentForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Search functionality
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                searchCourses(query);
            }
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    searchCourses(query);
                }
            }
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(18, 18, 18, 0.98)';
        } else {
            navbar.style.background = 'rgba(18, 18, 18, 0.95)';
        }
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.course-card, .stat, .testimonial');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Testimonial slider
    let currentSlide = 0;
    const testimonials = document.querySelectorAll('.testimonial');
    
    function showSlide(n) {
        testimonials.forEach(testimonial => testimonial.classList.remove('active'));
        currentSlide = (n + testimonials.length) % testimonials.length;
        testimonials[currentSlide].classList.add('active');
    }
    
    // Auto-advance testimonials
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
    
    // Authentication button event listeners
    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginModal);
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', showSignupModal);
    }
    
    // Initialize language
    initializeLanguage();
});

// Utility functions
function formatPrice(price) {
    return `$${price}`;
}

function formatDuration(duration) {
    return duration;
}

// Authentication functions
function showLoginModal() {
    const loginModal = document.createElement('div');
    loginModal.className = 'modal';
    loginModal.id = 'login-modal';
    loginModal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeLoginModal()">&times;</span>
            <h2>تسجيل الدخول</h2>
            <form id="login-form">
                <div class="form-group">
                    <label for="login-email">البريد الإلكتروني:</label>
                    <input type="email" id="login-email" required>
                </div>
                <div class="form-group">
                    <label for="login-password">كلمة المرور:</label>
                    <input type="password" id="login-password" required>
                </div>
                <button type="submit" class="btn-primary">تسجيل الدخول</button>
            </form>
            <p style="text-align: center; margin-top: 1rem; color: #b0b0b0;">
                ليس لديك حساب؟ <a href="#" onclick="closeLoginModal(); showSignupModal();" style="color: #9370DB;">إنشاء حساب جديد</a>
            </p>
        </div>
    `;
    document.body.appendChild(loginModal);
    loginModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Handle login form submission
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Simulate login process
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'جاري التحقق...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            if (email && password) {
                alert('تم تسجيل الدخول بنجاح! مرحباً بك في Afaq');
                closeLoginModal();
                // Update UI to show logged in state
                updateAuthUI(true, email);
            } else {
                alert('يرجى إدخال البريد الإلكتروني وكلمة المرور');
            }
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function showSignupModal() {
    const signupModal = document.createElement('div');
    signupModal.className = 'modal';
    signupModal.id = 'signup-modal';
    signupModal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeSignupModal()">&times;</span>
            <h2>إنشاء حساب جديد</h2>
            <form id="signup-form">
                <div class="form-group">
                    <label for="signup-name">الاسم الكامل:</label>
                    <input type="text" id="signup-name" required>
                </div>
                <div class="form-group">
                    <label for="signup-email">البريد الإلكتروني:</label>
                    <input type="email" id="signup-email" required>
                </div>
                <div class="form-group">
                    <label for="signup-password">كلمة المرور:</label>
                    <input type="password" id="signup-password" required>
                </div>
                <div class="form-group">
                    <label for="signup-confirm-password">تأكيد كلمة المرور:</label>
                    <input type="password" id="signup-confirm-password" required>
                </div>
                <button type="submit" class="btn-primary">إنشاء الحساب</button>
            </form>
            <p style="text-align: center; margin-top: 1rem; color: #b0b0b0;">
                لديك حساب بالفعل؟ <a href="#" onclick="closeSignupModal(); showLoginModal();" style="color: #9370DB;">تسجيل الدخول</a>
            </p>
        </div>
    `;
    document.body.appendChild(signupModal);
    signupModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Handle signup form submission
    const signupForm = document.getElementById('signup-form');
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;
        
        if (password !== confirmPassword) {
            alert('كلمات المرور غير متطابقة');
            return;
        }
        
        // Simulate signup process
        const submitBtn = signupForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'جاري إنشاء الحساب...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            if (name && email && password) {
                alert('تم إنشاء الحساب بنجاح! مرحباً بك في Afaq');
                closeSignupModal();
                // Update UI to show logged in state
                updateAuthUI(true, name);
            } else {
                alert('يرجى ملء جميع الحقول المطلوبة');
            }
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function closeLoginModal() {
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
        loginModal.remove();
        document.body.style.overflow = 'auto';
    }
}

function closeSignupModal() {
    const signupModal = document.getElementById('signup-modal');
    if (signupModal) {
        signupModal.remove();
        document.body.style.overflow = 'auto';
    }
}

function updateAuthUI(isLoggedIn, userName) {
    const navAuth = document.querySelector('.nav-auth');
    if (isLoggedIn) {
        navAuth.innerHTML = `
            <div class="user-menu">
                <span class="user-name">مرحباً، ${userName}</span>
                <button class="btn-logout" onclick="logout()">تسجيل الخروج</button>
            </div>
        `;
    } else {
        navAuth.innerHTML = `
            <button class="btn-login">تسجيل الدخول</button>
            <button class="btn-signup">إنشاء حساب</button>
        `;
        // Re-attach event listeners
        document.querySelector('.btn-login').addEventListener('click', showLoginModal);
        document.querySelector('.btn-signup').addEventListener('click', showSignupModal);
    }
}

function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        updateAuthUI(false);
        alert('تم تسجيل الخروج بنجاح');
    }
}

// Language switching function
function changeLanguage(lang) {
    currentLanguage = lang;
    
    // Update HTML lang and dir attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update body direction
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.textAlign = lang === 'ar' ? 'right' : 'left';
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach((link, index) => {
        const keys = ['home', 'courses', 'about', 'blog', 'contact'];
        if (keys[index]) {
            link.textContent = translations[lang][keys[index]];
        }
    });
    
    // Update search placeholder
    document.getElementById('search-input').placeholder = translations[lang].searchPlaceholder;
    
    // Update auth buttons
    const loginBtn = document.querySelector('.btn-login');
    const signupBtn = document.querySelector('.btn-signup');
    if (loginBtn) loginBtn.textContent = translations[lang].login;
    if (signupBtn) signupBtn.textContent = translations[lang].signup;
    
    // Update hero section
    document.querySelector('.hero-title').textContent = translations[lang].heroTitle;
    document.querySelector('.hero-subtitle').textContent = translations[lang].heroSubtitle;
    document.querySelectorAll('.hero-buttons button').forEach((btn, index) => {
        btn.textContent = index === 0 ? translations[lang].enrollNow : translations[lang].learnMore;
    });
    
    // Update section headers
    const featuredCoursesHeader = document.querySelector('.featured-courses .section-header h2');
    if (featuredCoursesHeader) featuredCoursesHeader.textContent = translations[lang].featuredCourses;
    
    const featuredCoursesSubtitle = document.querySelector('.featured-courses .section-header p');
    if (featuredCoursesSubtitle) featuredCoursesSubtitle.textContent = translations[lang].coursesSubtitle;
    
    // Update course cards
    updateCourseCards(lang);
    
    // Update about section
    const aboutTitle = document.querySelector('.about-text h2');
    if (aboutTitle) aboutTitle.textContent = translations[lang].aboutTitle;
    
    const aboutDesc = document.querySelector('.about-text p');
    if (aboutDesc) aboutDesc.textContent = translations[lang].aboutDesc;
    
    // Update stats
    const stats = document.querySelectorAll('.stat p');
    const statKeys = ['studentsEnrolled', 'expertInstructors', 'coursesCount', 'successRate'];
    stats.forEach((stat, index) => {
        if (statKeys[index]) {
            stat.textContent = translations[lang][statKeys[index]];
        }
    });
    
    // Update testimonials
    const testimonialsTitle = document.querySelector('.testimonials .section-header h2');
    if (testimonialsTitle) testimonialsTitle.textContent = translations[lang].testimonialsTitle;
    
    const testimonialText = document.querySelector('.testimonial p');
    if (testimonialText) testimonialText.textContent = translations[lang].testimonialText;
    
    const testimonialAuthor = document.querySelector('.testimonial-author span');
    if (testimonialAuthor) testimonialAuthor.textContent = translations[lang].frontendDeveloper;
    
    // Update footer
    const footerDesc = document.querySelector('.footer-section p');
    if (footerDesc) footerDesc.textContent = translations[lang].footerDesc;
    
    const quickLinks = document.querySelector('.footer-section h4');
    if (quickLinks) quickLinks.textContent = translations[lang].quickLinks;
    
    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) footerBottom.textContent = `© 2024 ${lang === 'ar' ? 'أفق' : 'Afaq'}. ${translations[lang].allRightsReserved}`;
    
    // Update view all courses button
    const viewAllBtn = document.querySelector('.btn-view-all');
    if (viewAllBtn) viewAllBtn.textContent = translations[lang].viewAllCourses;
    
    // Update courses page elements
    const coursesHeader = document.querySelector('.courses-header h1');
    if (coursesHeader) coursesHeader.textContent = translations[lang].coursesHeader;
    
    const coursesSubtitle = document.querySelector('.courses-header p');
    if (coursesSubtitle) coursesSubtitle.textContent = translations[lang].coursesSubtitle;
    
    // Update filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterKeys = ['allCourses', 'webDesignFilter', 'appDevelopmentFilter', 'graphicDesignFilter', 'videoEditingFilter', 'digitalMarketingFilter'];
    filterBtns.forEach((btn, index) => {
        if (filterKeys[index]) {
            btn.textContent = translations[lang][filterKeys[index]];
        }
    });
    
    // Update course cards on courses page
    updateCoursesPageCards(lang);
    
    // Update about page elements
    const aboutHeader = document.querySelector('.about-header h1');
    if (aboutHeader) aboutHeader.textContent = translations[lang].aboutUs;
    
    const aboutHeaderDesc = document.querySelector('.about-header p');
    if (aboutHeaderDesc) aboutHeaderDesc.textContent = translations[lang].aboutHeader;
    
    const missionTitle = document.querySelector('.about-text h2');
    if (missionTitle) missionTitle.textContent = translations[lang].ourMission;
    
    const aboutDesc1 = document.querySelector('.about-text p:first-of-type');
    if (aboutDesc1) aboutDesc1.textContent = translations[lang].aboutDesc1;
    
    const aboutDesc2 = document.querySelector('.about-text p:last-of-type');
    if (aboutDesc2) aboutDesc2.textContent = translations[lang].aboutDesc2;
    
    const teamTitle = document.querySelector('.team-section .section-header h2');
    if (teamTitle) teamTitle.textContent = translations[lang].ourExpertTeam;
    
    const teamSubtitle = document.querySelector('.team-section .section-header p');
    if (teamSubtitle) teamSubtitle.textContent = translations[lang].meetProfessionals;
    
    // Update team member roles
    const teamRoles = document.querySelectorAll('.team-member p');
    const roleKeys = ['leadWebInstructor', 'mobileAppExpert', 'graphicDesignSpecialist'];
    teamRoles.forEach((role, index) => {
        if (roleKeys[index]) {
            role.textContent = translations[lang][roleKeys[index]];
        }
    });
    
    // Update blog page elements
    const blogHeader = document.querySelector('.blog-header h1');
    if (blogHeader) blogHeader.textContent = translations[lang].latestArticles;
    
    const blogSubtitle = document.querySelector('.blog-header p');
    if (blogSubtitle) blogSubtitle.textContent = translations[lang].insightsAndTips;
    
    // Update blog post titles and content
    const blogTitles = document.querySelectorAll('.blog-post h2');
    const blogTitleKeys = ['futureOfWebDev', 'mobileAppBestPractices', 'designPrinciples'];
    blogTitles.forEach((title, index) => {
        if (blogTitleKeys[index]) {
            title.textContent = translations[lang][blogTitleKeys[index]];
        }
    });
    
    // Update blog post descriptions
    const blogDescs = document.querySelectorAll('.blog-post p:not(.post-meta)');
    const blogDescKeys = ['exploreTrends', 'learnBestPractices', 'discoverPrinciples'];
    blogDescs.forEach((desc, index) => {
        if (blogDescKeys[index]) {
            desc.textContent = translations[lang][blogDescKeys[index]];
        }
    });
    
    // Update read more links
    const readMoreLinks = document.querySelectorAll('.read-more');
    readMoreLinks.forEach(link => {
        link.textContent = translations[lang].readMore;
    });
    
    // Update contact page elements
    const contactHeader = document.querySelector('.contact-header h1');
    if (contactHeader) contactHeader.textContent = translations[lang].contactUs;
    
    const contactSubtitle = document.querySelector('.contact-header p');
    if (contactSubtitle) contactSubtitle.textContent = translations[lang].getInTouch;
    
    const contactFormTitle = document.querySelector('.contact-form h2');
    if (contactFormTitle) contactFormTitle.textContent = translations[lang].sendMessage;
    
    // Update contact form labels
    const contactLabels = document.querySelectorAll('.contact-form label');
    const labelKeys = ['fullName', 'email', 'subject', 'message'];
    contactLabels.forEach((label, index) => {
        if (labelKeys[index]) {
            label.textContent = translations[lang][labelKeys[index]];
        }
    });
    
    const contactSubmitBtn = document.querySelector('.contact-form .btn-primary');
    if (contactSubmitBtn) contactSubmitBtn.textContent = translations[lang].sendMessageBtn;
    
    const contactInfoTitle = document.querySelector('.contact-info h2');
    if (contactInfoTitle) contactInfoTitle.textContent = translations[lang].getInTouchTitle;
    
    // Update contact info labels
    const contactInfoLabels = document.querySelectorAll('.contact-info h3');
    const infoLabelKeys = ['email', 'phone', 'address'];
    contactInfoLabels.forEach((label, index) => {
        if (infoLabelKeys[index]) {
            label.textContent = translations[lang][infoLabelKeys[index]];
        }
    });
    
    // Save language preference
    localStorage.setItem('preferredLanguage', lang);
}

function updateCourseCards(lang) {
    const courseCards = document.querySelectorAll('.course-card');
    const courseKeys = ['webDesign', 'appDevelopment', 'graphicDesign'];
    const descKeys = ['webDesignDesc', 'appDevelopmentDesc', 'graphicDesignDesc'];
    
    courseCards.forEach((card, index) => {
        if (courseKeys[index]) {
            const title = card.querySelector('h3');
            const desc = card.querySelector('p');
            const enrollBtn = card.querySelector('.btn-enroll');
            
            if (title) title.textContent = translations[lang][courseKeys[index]];
            if (desc) desc.textContent = translations[lang][descKeys[index]];
            if (enrollBtn) enrollBtn.textContent = translations[lang].enrollNow;
        }
    });
}

function updateCoursesPageCards(lang) {
    const courseCards = document.querySelectorAll('.course-card');
    const courseKeys = ['webDesign', 'reactDevelopment', 'appDevelopment', 'graphicDesign', 'videoEditing', 'digitalMarketing'];
    const descKeys = ['webDesignDesc', 'reactDevelopmentDesc', 'appDevelopmentDesc', 'graphicDesignDesc', 'videoEditingDesc', 'digitalMarketingDesc'];
    
    courseCards.forEach((card, index) => {
        if (courseKeys[index]) {
            const title = card.querySelector('h3');
            const desc = card.querySelector('p');
            const enrollBtn = card.querySelector('.btn-enroll');
            const courseName = card.querySelector('h3')?.textContent;
            
            if (title) title.textContent = translations[lang][courseKeys[index]];
            if (desc) desc.textContent = translations[lang][descKeys[index]];
            if (enrollBtn) {
                enrollBtn.textContent = translations[lang].enrollNow;
                // Update onclick parameter
                enrollBtn.setAttribute('onclick', `enrollCourse('${translations[lang][courseKeys[index]]}')`);
            }
        }
    });
}

// Initialize language on page load
function initializeLanguage() {
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'ar';
    changeLanguage(savedLanguage);
}

// Testimonials functionality
let currentTestimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    // Hide all testimonials
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show current testimonial
    if (testimonials[index]) {
        testimonials[index].classList.add('active');
    }
    
    // Activate current dot
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

function changeTestimonial(direction) {
    currentTestimonialIndex += direction;
    
    if (currentTestimonialIndex >= testimonials.length) {
        currentTestimonialIndex = 0;
    } else if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = testimonials.length - 1;
    }
    
    showTestimonial(currentTestimonialIndex);
}

function currentTestimonial(index) {
    currentTestimonialIndex = index - 1; // Convert to 0-based index
    showTestimonial(currentTestimonialIndex);
}

// Auto-rotate testimonials
function autoRotateTestimonials() {
    setInterval(() => {
        changeTestimonial(1);
    }, 5000); // Change every 5 seconds
}

// Initialize testimonials when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (testimonials.length > 0) {
        showTestimonial(0);
        autoRotateTestimonials();
    }
});

// Export functions for global access
window.scrollToCourses = scrollToCourses;
window.scrollToAbout = scrollToAbout;
window.enrollCourse = enrollCourse;
window.showLoginModal = showLoginModal;
window.showSignupModal = showSignupModal;
window.closeLoginModal = closeLoginModal;
window.closeSignupModal = closeSignupModal;
window.logout = logout;
window.changeLanguage = changeLanguage;
window.changeTestimonial = changeTestimonial;
window.currentTestimonial = currentTestimonial;
