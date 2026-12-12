console.log('JS подключён и работает');

const burger = document.querySelector(".burger");
const navLinks = document.getElementById("navLinks");
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");
const slider = document.querySelector(".featured-slider");
const prevBtn = document.querySelector(".arrow-btn.left");
const nextBtn = document.querySelector(".arrow-btn.right");
const categoryTabs = document.querySelectorAll(".categories-tabs .tab");
const categoryContents = document.querySelectorAll(".tab-content");
const footerTabs = document.querySelectorAll(".footer-nav .footer-tab");
const qaItems = document.querySelectorAll(".qa-item");
const cookieBanner = document.getElementById("cookieBanner");
const cookieAccept = document.getElementById("cookieAccept");
const cookieDetails = document.getElementById("cookieDetails");
const contactBtn = document.querySelector('.btn-contact');
const contactModal = document.getElementById('contactModal');
const closeModalBtn = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');



console.log("Бургер:", burger);
console.log("Меню:", navLinks);

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", () => {
        dropdownToggle.classList.toggle("active");
        dropdownMenu.classList.toggle("active");
    });
}

let currentIndex = 0;

if (slider && prevBtn && nextBtn) {

    function updateSlider() {
        const cards = slider.querySelectorAll(".product-card");
        if (cards.length === 0) return;

        const cardWidth = cards[0].offsetWidth;
        const gap = 30; 
        

        const containerWidth = slider.parentElement.offsetWidth;
 
        const visibleCards = Math.floor(containerWidth / (cardWidth + gap));
        

        const maxIndex = Math.max(0, cards.length - visibleCards);

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const moveAmount = (cardWidth + gap) * currentIndex;
        slider.style.transform = `translateX(-${moveAmount}px)`;
    }

    nextBtn.addEventListener("click", () => {
        currentIndex++;
        updateSlider();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex--;
        updateSlider();
    });
}


if (categoryTabs.length > 0 && categoryContents.length > 0) {
    categoryTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            categoryTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const targetContent = tab.getAttribute("data-tab");

            categoryContents.forEach(content => {
                content.classList.remove("active");
            });

            const activeContent = document.querySelector(`.tab-content[data-content="${targetContent}"]`);
            if (activeContent) {
                activeContent.classList.add("active");
            }
        });
    });
    
}


if (footerTabs.length > 0) {
    footerTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            footerTabs.forEach(t => t.classList.remove("active"));

            tab.classList.add("active");
        });
    });
}


if (qaItems.length > 0) {
    qaItems.forEach(item => {
        const question = item.querySelector(".qa-question");

        question.addEventListener("click", () => {
            const isOpen = item.classList.toggle("open");

            if (isOpen) {
                qaItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove("open");
                    }
                });
            }

        });
    });
}

if (localStorage.getItem("cookiesAccepted") === "true") {
    if (cookieBanner) cookieBanner.classList.add("hidden");
}

if (cookieAccept && cookieBanner) {
    cookieAccept.addEventListener("click", () => {
        cookieBanner.classList.add("hidden");
        //localStorage.setItem("cookiesAccepted", "true");
    });
}


if (contactBtn && contactModal) {
    contactBtn.addEventListener('click', () => {
        contactModal.classList.add('active');
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            contactModal.classList.remove('active');
        });
    }

    contactModal.addEventListener('click', (event) => {
        if (event.target === contactModal) {
            contactModal.classList.remove('active');
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); 
            alert('Спасибо!');
            contactModal.classList.remove('active'); 
            contactForm.reset(); 
        });
    }
}