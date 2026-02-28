// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation Function
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// Trigger reveal on load
window.onload = () => {
    reveal();
};

// Mobile Menu Toggle (Basic functionality, could be enhanced if needed)
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    // A simple toggle logic
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
        mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(10, 25, 47, 0.95)';
        navLinks.style.padding = '20px';
        mobileBtn.innerHTML = '<i class="fa-solid fa-times"></i>';
    }
});

// --- Modal Logic ---

// Course Data for the Details Modal
const courseData = {
    'ai': {
        title: 'AI Tools Mastery',
        badge: 'Advanced',
        img: 'assets/images/ai_tools.png',
        desc: 'Is course mein aap mukhtalif AI tools (jaise ChatGPT, Midjourney, waghera) ka behtareen istemal seekhenge taake aap apne rozmarra ke kamo ko tezi aur maharat se anjam de sakein.',
        features: [
            '<i class="fa-solid fa-check"></i> Jadid AI Tools ka Taaruf',
            '<i class="fa-solid fa-check"></i> Prompt Engineering',
            '<i class="fa-solid fa-check"></i> AI se Content Creation',
            '<i class="fa-solid fa-check"></i> Practical Projects'
        ]
    },
    'web': {
        title: 'Web Based Software Course',
        badge: 'Intermediate',
        img: 'assets/images/web_dev.png',
        desc: 'Ek mukammal web development course jahan aap HTML, CSS aur JavaScript se lekar advanced frameworks tak seekhenge aur apna portfolio banayenge.',
        features: [
            '<i class="fa-solid fa-check"></i> HTML5, CSS3, JS',
            '<i class="fa-solid fa-check"></i> Responsive Design',
            '<i class="fa-solid fa-check"></i> Backend Basics',
            '<i class="fa-solid fa-check"></i> Real-world Web Apps'
        ]
    },
    'basic': {
        title: 'Basic Computer Course',
        badge: 'Beginner',
        img: 'assets/images/basic_computer.png',
        desc: 'Agar aap computer ki dunya mein naye hain, toh yeh course aapko computer chalane, internet istemal karne aur office tools chalane mein maharat dega.',
        features: [
            '<i class="fa-solid fa-check"></i> MS Office (Word, Excel, PPT)',
            '<i class="fa-solid fa-check"></i> Internet Surfing',
            '<i class="fa-solid fa-check"></i> Email aur Communication',
            '<i class="fa-solid fa-check"></i> Windows Basics'
        ]
    }
};

// DOM Elements
const courseModal = document.getElementById('course-modal');
const admissionModalComputer = document.getElementById('admission-modal-computer');
const admissionModalQuran = document.getElementById('admission-modal-quran');
const closeCourseModalBtn = document.getElementById('close-course-modal');
const closeAdmissionModalBtns = document.querySelectorAll('.close-admission-modal');
const admissionForms = document.querySelectorAll('.admission-form');

// Course Modal Content Elements
const modalCourseTitle = document.getElementById('modal-course-title');
const modalCourseBadge = document.getElementById('modal-course-badge');
const modalCourseImg = document.getElementById('modal-course-img');
const modalCourseDesc = document.getElementById('modal-course-desc');
const modalCourseFeatures = document.getElementById('modal-course-features');
const modalDakhlaBtn = document.getElementById('modal-dakhla-btn');

// Event Listeners for Opening Modals
document.querySelectorAll('.btn-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const courseId = btn.getAttribute('data-course');
        const data = courseData[courseId];

        if (data) {
            modalCourseTitle.textContent = data.title;
            modalCourseBadge.textContent = data.badge;
            modalCourseImg.src = data.img;
            modalCourseDesc.textContent = data.desc;
            modalCourseFeatures.innerHTML = data.features.map(f => `<div class="feature-item">${f}</div>`).join('');

            // Set data attribute on the modal dakhla button so we know which course to pre-select
            modalDakhlaBtn.setAttribute('data-target-course', data.title);

            courseModal.classList.add('show');
        }
    });
});

document.querySelectorAll('.btn-admission').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        let courseTitle;
        let type;

        if (btn.id === 'modal-dakhla-btn') {
            courseTitle = btn.getAttribute('data-target-course');
            type = 'computer'; // since only computer courses have details modal right now
            // Close course modal first
            courseModal.classList.remove('show');
        } else {
            courseTitle = btn.getAttribute('data-course-title');
            type = btn.getAttribute('data-type');
        }

        const targetModal = type === 'quran' ? admissionModalQuran : admissionModalComputer;

        if (targetModal) {
            const currentSelectInput = targetModal.querySelector('.course-select');

            // Pre-select course in the admission form if applicable
            if (courseTitle && currentSelectInput) {
                Array.from(currentSelectInput.options).forEach(option => {
                    if (option.value === courseTitle) {
                        option.selected = true;
                    }
                });
            }

            // Short delay if coming from course modal for smoother transition
            setTimeout(() => {
                targetModal.classList.add('show');
            }, 100);
        }
    });
});

// Event Listeners for Closing Modals
const closeModals = () => {
    if (courseModal) courseModal.classList.remove('show');
    if (admissionModalComputer) admissionModalComputer.classList.remove('show');
    if (admissionModalQuran) admissionModalQuran.classList.remove('show');
};

if (closeCourseModalBtn) closeCourseModalBtn.addEventListener('click', closeModals);
closeAdmissionModalBtns.forEach(btn => btn.addEventListener('click', closeModals));

// Close when clicking outside of the modal content
window.addEventListener('click', (e) => {
    if (e.target === courseModal || e.target === admissionModalComputer || e.target === admissionModalQuran) {
        closeModals();
    }
});

// Handle Form Submission (Mock)
admissionForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const studentNameInput = form.querySelector('[name="name"]');
        const studentName = studentNameInput ? studentNameInput.value : 'Student';
        alert(`Shukriya ${studentName}! Aapki form mosool ho gayi hai. Hum jald aap se rabta karenge.`);
        closeModals();
        form.reset();
    });
});
