// Saya butuh js untuk buat pergantian foto di ID jumbotron
document.addEventListener('DOMContentLoaded', function () {

    // array foto-foto ikonik denpasar, saya pake 3 foto
    const images = [
        'assets/image/hero1.jpg',
        'assets/image/hero2.jpg',
        'assets/image/hero3.jpg'
    ];

    const jumbotron = document.querySelector('#jumbotron');
    let currentIndex = 0;

    function changeBackground() {
        jumbotron.style.opacity = 0;

        setTimeout(() => {
        jumbotron.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url('${images[currentIndex]}')`;
      
        currentIndex++;
        if (currentIndex >= images.length) {
            currentIndex = 0;
        }
      
        jumbotron.style.opacity = 1;
        }, 600);
    }

    setInterval(changeBackground, 5000);
});