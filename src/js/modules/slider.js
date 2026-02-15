
const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  speed: 1000,
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper__btn-next',
    prevEl: '.swiper__btn-prev',
  },

 
});
const arrivalsSwiper = new Swiper('.arrivals__items-swiper',{
  slideClass: "arrivals__product",
  wrapperClass: "arrivals__items-wrap",
  direction: 'horizontal',
  slidesPerView: '5',
  slidesPerGroup: '1',
  scrollbar: {
    el: '.swiper-scrollbar',
  },
}
  )