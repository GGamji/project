const mainSwiper = new Swiper('.main-swiper', {
	loop: true,
	autoplay: {
		delay: 4000,
	},
	pagination: {
    el: '.swiper-pagination',
		clickable: true,
  },
	navigation: {
		nextEl: '.swiper-prev',
		prevEl: '.swiper-next',
  }
})