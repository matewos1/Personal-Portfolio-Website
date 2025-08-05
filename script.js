// Optional: Scroll to top button
window.addEventListener('scroll', () => {
    let scrollTopBtn = document.querySelector('.scroll-to-top');
    if (window.scrollY > 200) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
