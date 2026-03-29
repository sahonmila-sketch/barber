// Premium Barbershop Interactions

const translations = {
    uz: {
        nav_about: "Biz haqimizda",
        nav_services: "Xizmatlar",
        nav_masters: "Ustalar",
        nav_contacts: "Kontaktlar",
        btn_booking: "Onlayn yozilish",
        hero_title: "BlackKalpak BARBERSHOP",
        hero_desc: "Toshkentdagi premium darajadagi erkaklar sartaroshxonasi. Faqat professionallar, faqat sifat.",
        hero_btn_services: "Xizmatlar",
        hero_btn_barbados: "Barbados",
        hero_btn_login: "Kirish",
        about_title: "Atmosfera va Sifat",
        about_desc: "BlackKalpak — bu shunchaki sartaroshxona emas, bu erkaklar klubi. Bu yerda siz yuqori darajadagi xizmat, professional ustalar va haqiqiy erkaklar atmosferasidan bahramand bo'lasiz.",
        about_list_1: "Premium kosmetika mahsulotlari",
        about_list_2: "Professional va tajribali ustalar",
        about_list_3: "Sifatli xizmat va qulay sharoit",
        services_title: "Bizning Xizmatlar",
        service_1_name: "Erkaklar soch turmagi",
        service_1_desc: "Konkret va zamonaviy ko'rinish uchun",
        service_2_name: "Soqol va mo'ylov parvarishi",
        service_2_desc: "Ideal shakl va parvarish",
        service_3_name: "Kompleks (Soch + Soqol)",
        service_3_desc: "To'liq paket va maxsus taklif",
        service_4_name: "Bolalar soch turmagi",
        service_4_desc: "Kichik mehmonlarimiz uchun",
        masters_title: "Bizning Ustalar",
        footer_addr: "Toshkent sh., Shota Rustaveli ko'chasi, 57",
        footer_hours: "Ish vaqti: 10:00 - 22:00",
        footer_links_title: "Tezkor havolalar",
        footer_social_title: "Bizni kuzating"
    },
    ru: {
        nav_about: "О нас",
        nav_services: "Услуги",
        nav_masters: "Мастера",
        nav_contacts: "Контакты",
        btn_booking: "Онлайн запись",
        hero_title: "BlackKalpak BARBERSHOP",
        hero_desc: "Премиальный барбершоп в Ташкенте. Только профессионалы, только качество.",
        hero_btn_services: "Услуги",
        hero_btn_barbados: "Барбадос",
        hero_btn_login: "Войти",
        about_title: "Атмосфера и Качество",
        about_desc: "CULT — это не просто барбершоп, это мужской клуб. Здесь вы насладитесь высококлассным сервисом и истинно мужской атмосферой.",
        about_list_1: "Премиальная косметика",
        about_list_2: "Профессиональные мастера",
        about_list_3: "Качественный сервис и комфорт",
        services_title: "Наши Услуги",
        service_1_name: "Мужская стрижка",
        service_1_desc: "Для конкретного и современного образа",
        service_2_name: "Уход за бородой и усами",
        service_2_desc: "Идеальная форма и уход",
        service_3_name: "Комплекс (Стрижка + Борода)",
        service_3_desc: "Полный пакет и спецпредложение",
        service_4_name: "Детская стрижка",
        service_4_desc: "Для наших маленьких гостей",
        masters_title: "Наши Мастера",
        footer_addr: "г. Ташкент, ул. Шота Руставели, 57",
        footer_hours: "Время работы: 10:00 - 22:00",
        footer_links_title: "Быстрые ссылки",
        footer_social_title: "Мы в соцсетях"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const langUz = document.getElementById('lang-uz');
    const langRu = document.getElementById('lang-ru');

    // User Session Management
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userDisplay = document.getElementById('user-display');
    const authActions = document.getElementById('auth-actions');
    const userNameEl = document.getElementById('user-name');
    const logoutBtn = document.getElementById('logout-btn');

    if (currentUser) {
        userDisplay.style.display = 'flex';
        authActions.style.display = 'none';
        userNameEl.innerText = currentUser.name;
    }

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.reload();
    });

    // Language Toggle
    function setLanguage(lang) {
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
        document.getElementById('lang-uz').classList.toggle('active', lang === 'uz');
        document.getElementById('lang-ru').classList.toggle('active', lang === 'ru');
        localStorage.setItem('preferredLang', lang);
    }

    langUz.addEventListener('click', () => setLanguage('uz'));
    langRu.addEventListener('click', () => setLanguage('ru'));
    setLanguage(localStorage.getItem('preferredLang') || 'uz');

    // Modal Elements Safe Selectors
    const bookingModal = document.getElementById('booking-modal');
    const reviewModal = document.getElementById('review-modal');
    
    // Global Event Delegation for Clicks (Most robust method)
    document.body.addEventListener('click', (e) => {
        // 1. Booking Trigger
        const bookBtn = e.target.closest('.trigger-booking');
        if (bookBtn) {
            e.preventDefault();
            if (!currentUser) {
                alert('Iltimos, avval tizimga kiring!');
                window.location.href = 'auth.html';
                return;
            }
            if (bookingModal) bookingModal.style.display = 'flex';
        }

        // 2. Close logic for ALL modals (X buttons)
        if (e.target.classList.contains('close-modal')) {
            const modal = e.target.closest('.modal');
            if (modal) modal.style.display = 'none';
        }

        // 3. Mark all notifications as read when opening panel
        if (e.target.id === 'noti-btn' || e.target.closest('#noti-btn')) {
            e.stopPropagation();
            if (notiPanel) {
                notiPanel.classList.toggle('active');
                const nt = JSON.parse(localStorage.getItem('notifications') || '[]');
                nt.forEach(n => { if (n.email === currentUser?.email) n.read = true; });
                localStorage.setItem('notifications', JSON.stringify(nt));
                updateNotifications();
            }
        }
    });

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) bookingModal.style.display = 'none';
        if (e.target === reviewModal) reviewModal.style.display = 'none';
    });

    // Review Logic
    const addReviewBtn = document.getElementById('add-review-btn');
    const reviewForm = document.getElementById('review-form');
    const reviewsContainer = document.getElementById('reviews-container');

    function updateReviewsUI() {
        if (!reviewsContainer) return;
        const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        if (reviews.length === 0) {
            reviewsContainer.innerHTML = '<p style="text-align:center; width:100%; color:#666;">Hozircha fikrlar yo\'q.</p>';
            return;
        }
        reviewsContainer.innerHTML = reviews.map(r => `
            <div class="review-card fade-up visible">
                <div class="rev-header">
                    <span class="rev-name">${r.userName}</span>
                    <span class="rev-rating">${'⭐'.repeat(r.rating)}</span>
                </div>
                <p style="font-size: 14px; color: #aaa; line-height: 1.4;">${r.text}</p>
                <small style="color:#555; display:block; margin-top:10px;">${r.time}</small>
            </div>
        `).join('');
    }

    if (addReviewBtn) {
        addReviewBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!currentUser) {
                alert('Iltimos, avval tizimga kiring!');
                window.location.href = 'auth.html';
                return;
            }
            if (reviewModal) reviewModal.style.display = 'flex';
        });
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const rating = document.getElementById('rev-rating').value;
            const text = document.getElementById('rev-text').value;

            const review = {
                userName: currentUser.name,
                rating,
                text,
                time: new Date().toLocaleDateString()
            };

            const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
            reviews.unshift(review);
            localStorage.setItem('reviews', JSON.stringify(reviews));

            alert('Fikringiz uchun rahmat!');
            if (reviewModal) reviewModal.style.display = 'none';
            reviewForm.reset();
            updateReviewsUI();
        });
    }

    updateReviewsUI();

    // Booking Submission Logic
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const service = document.getElementById('book-service').value;
            const time = document.getElementById('book-time').value;

            const booking = {
                id: Date.now(),
                userEmail: currentUser.email,
                userName: currentUser.name,
                service,
                time,
                status: 'pending'
            };

            const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            bookings.push(booking);
            localStorage.setItem('bookings', JSON.stringify(bookings));
            addNotification(currentUser.email, `Sizning "${service}" uchun buyurtmangiz qabul qilindi. Tasdiqlanishini kuting.`);
            
            alert('Buyurtma qabul qilindi! Adminga xabar yuborildi.');
            if (bookingModal) bookingModal.style.display = 'none';
            updateNotifications();
        });
    }

    const notiPanel = document.getElementById('noti-panel');
    const notiList = document.getElementById('noti-list');
    const notiBadge = document.getElementById('noti-badge');

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#noti-panel') && !e.target.closest('#noti-btn')) {
            if (notiPanel) notiPanel.classList.remove('active');
        }
    });

    function addNotification(email, msg) {
        const nt = JSON.parse(localStorage.getItem('notifications') || '[]');
        nt.unshift({ email, msg, time: new Date().toLocaleTimeString(), read: false });
        localStorage.setItem('notifications', JSON.stringify(nt));
    }

    function updateNotifications() {
        if (!currentUser || !notiBadge || !notiList) return;
        const nt = JSON.parse(localStorage.getItem('notifications') || '[]');
        const userNt = nt.filter(n => n.email === currentUser.email);
        
        const unreadCount = userNt.filter(n => !n.read).length;
        notiBadge.innerText = unreadCount;
        notiBadge.style.display = unreadCount > 0 ? 'block' : 'none';

        if (userNt.length > 0) {
            notiList.innerHTML = userNt.map(n => `
                <div class="noti-item ${n.read ? '' : 'new'}">
                    <p>${n.msg}</p>
                    <small>${n.time}</small>
                </div>
            `).join('');
        } else {
            notiList.innerHTML = '<p style="color: #666; font-size: 14px; padding: 10px;">Yangi xabarlar yo\'q</p>';
        }
    }

    updateNotifications();

    // Safe Scroll Reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.section-title, .service-card, .master-card, .gallery-item, .glass-card, .about-images, .review-card, .map-wrapper').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(el);
    });
});
