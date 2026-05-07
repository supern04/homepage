// Hero Slider Logic (Refined for Hyundai Style)
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.left-arrow');
const nextBtn = document.querySelector('.right-arrow');
const scrollLine = document.querySelector('.scroll-line');
let currentSlide = 0;
let slideInterval;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    // Reset scroll line animation
    scrollLine.style.transition = 'none';
    scrollLine.style.width = '0';
    setTimeout(() => {
        scrollLine.style.transition = 'width 5s linear';
        scrollLine.style.width = '200px'; // Hyundai-style progress line
    }, 50);
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function startAutoSlide() {
    stopAutoSlide();
    slideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
    clearInterval(slideInterval);
}

if (nextBtn) nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoSlide();
});

if (prevBtn) prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoSlide();
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        startAutoSlide();
    });
});

// Initialize
showSlide(0);
startAutoSlide();

// Board Data Rendering
const boardData = [
    { title: '[공지] 동양미래대학교 로봇소프트웨어과 로봇 제작 심화 과정 신청 안내', date: '2026.05.07' },
    { title: '[포트폴리오] 캡스톤 디자인 경진대회 예선 참가자 명단 발표', date: '2026.05.05' },
    { title: '[동아리] MAS, MCA, SMART 등 전공동아리 신입 부원 모집', date: '2026.05.03' },
    { title: '[취업] AMK CE (Customer Engineer) 부문 캠퍼스 리크루팅 안내', date: '2026.04.30' },
    { title: '[장학] 2026학년도 1학기 로봇소프트웨어과 성적 및 실습 우수 장학금 신청', date: '2026.04.28' }
];

const boardList = document.getElementById('board-list');

function renderBoard() {
    if (!boardList) return;
    boardList.innerHTML = '';
    boardData.forEach(item => {
        const boardItem = document.createElement('a'); // Change to anchor tag
        boardItem.href = 'https://www.dongyang.ac.kr/dmu/4903/subview.do';
        boardItem.target = '_blank';
        boardItem.className = 'board-item';
        boardItem.style.textDecoration = 'none';
        boardItem.style.color = 'inherit';
        boardItem.innerHTML = `
            <span class="title">${item.title}</span>
            <span class="date">${item.date}</span>
        `;
        boardList.appendChild(boardItem);
    });
}

setTimeout(renderBoard, 800);

// Interactive UI Modals & Overlays
const userBtn = document.querySelector('.user-btn');
const searchBtn = document.querySelector('.search-btn');
const menuBtn = document.querySelector('.menu-btn');

const loginModal = document.getElementById('login-modal');
const searchOverlay = document.getElementById('search-overlay');
const fullMenu = document.getElementById('full-menu');

const loginClose = document.querySelector('.login-close');
const searchClose = document.querySelector('.search-close');
const menuClose = document.querySelector('.menu-close');

// Toggle Functions
function openModal(element) {
    if(element) element.classList.add('active');
}
function closeModal(element) {
    if(element) element.classList.remove('active');
}

// User (Login) Modal
if (userBtn) userBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(loginModal); });
if (loginClose) loginClose.addEventListener('click', () => closeModal(loginModal));

// Search Overlay
if (searchBtn) searchBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(searchOverlay); });
if (searchClose) searchClose.addEventListener('click', () => closeModal(searchOverlay));

// Full Menu (Hamburger)
if (menuBtn) menuBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(fullMenu); });
if (menuClose) menuClose.addEventListener('click', () => closeModal(fullMenu));

// Prevent form default on login
const loginForm = document.querySelector('.login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('로그인 기능은 준비 중입니다.');
        closeModal(loginModal);
    });
}

// Handle scroll progress bar
const scrollProgressBar = document.getElementById('scroll-progress-bar');
window.addEventListener('scroll', () => {
    const windowScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    if (scrollProgressBar) {
        scrollProgressBar.style.width = scrolled + '%';
    }
});

// Category Click Handler & Extra Effects
// (Already handled mostly by placeholder logic, but making it smoother)


// ============================================
// Scroll Animations (Intersection Observer)
// ============================================
const observerOptions = { root: null, threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ============================================
// Dynamic Free Board Logic (LocalStorage Mock of Firebase)
// ============================================
const STORAGE_KEY = 'dmu_free_board_posts';

// Initialize defaults if empty
if(!localStorage.getItem(STORAGE_KEY)) {
    const defaultPosts = [
        { title: '안녕하세요. 신규 가입 인사드립니다.', date: '2026.05.07' },
        { title: '로봇 암 제어 관련 질문이 있습니다.', date: '2026.05.06' },
        { title: 'AMK 면접 후기 공유합니다.', date: '2026.05.05' },
        { title: '캡스톤 디자인 팀원 급하게 구합니다! (1/4)', date: '2026.05.04' },
        { title: '회로 설계 참고할만한 자료 있을까요?', date: '2026.05.02' }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
}

function loadFreeBoard() {
    const listEl = document.getElementById('free-board-list');
    if(!listEl) return;
    
    listEl.innerHTML = '<div class="board-item loading" style="text-align:center; color:#888;">데이터를 불러오는 중입니다...</div>';
    
    // Simulate network delay
    setTimeout(() => {
        const posts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        listEl.innerHTML = '';
        posts.slice(0, 5).forEach(post => {
            const div = document.createElement('div');
            div.className = 'board-item';
            // Escaping basics to prevent XSS natively, though innerText is better
            div.innerHTML = `<span class="title"></span><span class="date">${post.date}</span>`;
            div.querySelector('.title').textContent = post.title;
            listEl.appendChild(div);
        });
    }, 400);
}

// Load dynamic board
setTimeout(loadFreeBoard, 800);

// Write Form Handler
const writeModal = document.getElementById('write-modal');
const writeClose = document.querySelector('.write-close');
const writePostBtn = document.getElementById('write-post-btn');
const writeForm = document.getElementById('write-form');

if(writePostBtn) writePostBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(writeModal); });
if(writeClose) writeClose.addEventListener('click', () => closeModal(writeModal));

if(writeForm) {
    writeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const titleInput = document.getElementById('post-title').value;
        const contentInput = document.getElementById('post-content').value;
        
        // DD format
        const today = new Date();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const dateStr = `2026.${mm}.${dd}`;

        const newPost = { title: titleInput, content: contentInput, date: dateStr };
        
        const posts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        posts.unshift(newPost); // add to top
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        
        document.getElementById('post-title').value = '';
        document.getElementById('post-content').value = '';
        closeModal(writeModal);
        
        loadFreeBoard();
        
        setTimeout(() => alert('게시글이 성공적으로 등록되었습니다!'), 100);
    });
}
