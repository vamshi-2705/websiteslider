$(document).ready(function () {
    let currentIndex = 0;
    const totalSlides = $('.slides img').length;
    const slideWidth = 1200;

    let interval;

    function goToSlide(index) {
        $('.slides').animate({
            marginLeft: -slideWidth * index
        }, 600);

        $('.dot').removeClass('active');
        $('.dot').eq(index).addClass('active');
    }

    function startAutoSlide() {
        interval = setInterval(function () {
            currentIndex = (currentIndex + 1) % totalSlides;
            goToSlide(currentIndex);
        }, 5000);
    }

    function stopAutoSlide() {
        clearInterval(interval);
    }

    $('.next').click(function () {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
    });

    $('.prev').click(function () {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(currentIndex);
    });

    $('.dot').click(function () {
        currentIndex = $(this).data('index');
        goToSlide(currentIndex);
    });

    $('.slider').hover(stopAutoSlide, startAutoSlide);

    startAutoSlide();
});
