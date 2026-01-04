const headerTransparent = document.querySelector('.header-transparent');
function checkHeader() {
  if(headerTransparent){
      if (window.scrollY > 20) {
      headerTransparent.classList.add('header-scrolled');
    } else {
      headerTransparent.classList.remove('header-scrolled');
    }
  }
}
window.addEventListener('scroll', checkHeader);
window.addEventListener('load', checkHeader);
window.addEventListener('resize', checkHeader);


let swiper = new Swiper(".hero__slider", {
    loop: true,
    spaceBetween: 0,
    slidesPerView: 1,
    allowTouchMove: true,
    pagination: {
        el: ".hero__slider-pagination",
        clickable: true,
    },
});


let advantagesSwiper = new Swiper(".advantages__slider", {
    loop: false,
    spaceBetween: 12,
    slidesPerView: 1.46,
    allowTouchMove: true,
    navigation: {
        nextEl: ".advantages__slider-next",
        prevEl: ".advantages__slider-prev",
    },
    pagination: {
        el: ".advantages__slider-pagination",
        clickable: true,
    },
    breakpoints: {
        769: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
        1025: {
            spaceBetween: 20,
            slidesPerView: 4,
        },
    },
});

let valuesSlider = new Swiper(".values__slider", {
    loop: false,
    spaceBetween: 12,
    slidesPerView: 1.46,
    allowTouchMove: true,
    navigation: {
        nextEl: ".values__slider-next",
        prevEl: ".values__slider-prev",
    },
    pagination: {
        el: ".values__slider-pagination",
        clickable: true,
    },
    breakpoints: {
        769: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
        1025: {
            spaceBetween: 20,
            slidesPerView: 4,
        },
    },
});

let gallerySlider = new Swiper(".gallery__slider", {
    loop: false,
    spaceBetween: 8,
    slidesPerView: 3,
    allowTouchMove: true,
    navigation: {
        nextEl: ".gallery__slider-next",
        prevEl: ".gallery__slider-prev",
    },
    pagination: {
        el: ".gallery__slider-pagination",
        clickable: true,
    },
    breakpoints: {
        769: {
            spaceBetween: 20,
            slidesPerView: 2,
        },
    },
});

let productAboutSlider = new Swiper(".product__about-slider", {
    loop: false,
    spaceBetween: 16,
    slidesPerView: 1.5,
    allowTouchMove: true,
    navigation: {
        nextEl: ".product__about-next",
        prevEl: ".product__about-prev",
    },
    pagination: {
        el: ".product__about-pagination",
        clickable: true,
    },
    breakpoints: {
        769: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
        1025: {
            spaceBetween: 20,
            slidesPerView: 4,
        },
    },
});

let interestedSlider = new Swiper(".interested__slider", {
    loop: false,
    spaceBetween: 12,
    slidesPerView: 1,
    allowTouchMove: true,
    navigation: {
        nextEl: ".interested__slider-next",
        prevEl: ".interested__slider-prev",
    },
    pagination: {
        el: ".interested__slider-pagination",
        clickable: true,
    },
    breakpoints: {
        769: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
    },
});


const productBottom = new Swiper(".product__slider-bottom", {
    slidesPerView: 4,
    spaceBetween: 12,
    watchSlidesProgress: true,
    slideToClickedSlide: true,
});
const productSlider = new Swiper(".product__slider", {
    loop: false,
    spaceBetween: 0,
    slidesPerView: 1,
    allowTouchMove: true,
    navigation: {
        nextEl: ".product__slider-next",
        prevEl: ".product__slider-prev",
    },
    pagination: {
        el: ".product__slider-pagination",
        clickable: true,
    },
    thumbs: {
        swiper: productBottom,
    },
});



resizeHeight()
function resizeHeight(){
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
window.addEventListener('resize', () => {
  resizeHeight()
});


const infoItems = document.querySelectorAll('.complex__info-item');
const complexItems = document.querySelectorAll('.complex__item');
function setActive(index) {
  infoItems.forEach(item => item.classList.remove('active'));
  complexItems.forEach(item => item.classList.remove('active'));
  infoItems[index].classList.add('active');
  complexItems[index].classList.add('active');
}
infoItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    setActive(index);
  });
});
complexItems.forEach((item, index) => {
  const top = item.querySelector('.complex__item-top');
  top.addEventListener('click', () => {
    setActive(index);
  });
});





const faqItems = document.querySelectorAll('.faq__item');
faqItems.forEach(item => {
  const title = item.querySelector('.faq__item-title');
  title.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach(el => el.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});



document.addEventListener('DOMContentLoaded', () => {
    const lang = document.querySelector('.header__lang');
    const items = lang.querySelectorAll('.header__lang-item');
    items.forEach(item => {
        item.addEventListener('click', (e) => {
            const isMobile = window.innerWidth < 768;
            const isActiveItem = item.classList.contains('active');
            if (isMobile && isActiveItem) {
                e.preventDefault();
                lang.classList.toggle('active');
                return;
            }
            items.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            lang.classList.remove('active');
        });
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header__lang')) {
            lang.classList.remove('active');
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.header__burger');
    const menu = document.querySelector('.header__menu');
    burger.addEventListener('click', () => {
        menu.classList.toggle('active');
    });
});

const menuSpans = document.querySelectorAll('.menu-item-children > a span');
menuSpans.forEach(span => {
  span.addEventListener('click', function(event) {
    event.preventDefault();
    const parentLi = span.closest('.menu-item-children');
    parentLi.classList.toggle('active');
  });
});
