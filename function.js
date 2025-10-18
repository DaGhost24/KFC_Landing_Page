// ====== MENU TOGGLE ======
const menutoggle = document.querySelector('.toggle');
const navigation = document.querySelector('.navigation');

menutoggle.onclick = () => {
    menutoggle.classList.toggle('active');
    navigation.classList.toggle('active');
};

// ====== IMAGE SLIDER ======
const slides = document.querySelectorAll('.slides');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let i = 0; // make sure to declare with let or const

function ActiveSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[n].classList.add('active');
}

// Next button
next.addEventListener('click', () => {
    i = (i + 1) % slides.length; // cleaner circular logic
    ActiveSlide(i);
});

// Previous button
prev.addEventListener('click', () => {
    i = (i - 1 + slides.length) % slides.length; // ensures it loops correctly backwards
    ActiveSlide(i);
});

// Optional: Auto-slide every 4 seconds
setInterval(() => {
    i = (i + 1) % slides.length;
    ActiveSlide(i);
}, 8000);