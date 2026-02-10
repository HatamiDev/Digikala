
// Swiper1
const swiper1 = new Swiper('.swiper1', {
    slidesPerView: 10, 
    spaceBetween: 5,     
    rtl: true,           
    navigation: {
        nextEl: '.dk-next',
        prevEl: '.dk-prev',
    },
});


const storyModal = document.getElementById('storyModal');
const storyVideo = document.getElementById('storyVideo');
const storyFooterImg = document.getElementById('storyFooterImg');
const storyFooterTitle = document.getElementById('storyFooterTitle');
const closeStoryBtn = document.querySelector('.close-story');

const storySlides = document.querySelectorAll('.swiper1 .swiper-slide');

storySlides.forEach(slide => {
    slide.addEventListener('click', function() {
        const videoSrc = this.getAttribute('data-video');
        const imgSrc = this.querySelector('img').src;
        const title = this.querySelector('.slide-caption').innerText;

        if (videoSrc) {
            storyVideo.src = videoSrc;
      
            if(storyFooterImg) storyFooterImg.src = imgSrc;
            if(storyFooterTitle) storyFooterTitle.innerText = title;

            storyModal.style.display = 'flex';
            storyVideo.play().catch(error => {
                console.log("پخش خودکار نیاز به اجازه کاربر دارد");
            });
        }
    });
});


function closeStoryModal() {
    storyModal.style.display = 'none';
    storyVideo.pause();
    storyVideo.src = ""; 
}


if(closeStoryBtn) closeStoryBtn.onclick = closeStoryModal;

storyModal.onclick = function(e) {
    if (e.target === storyModal) closeStoryModal();
};

document.addEventListener('keydown', function(e) {
    if (e.key === "Escape" && storyModal.style.display === 'flex') {
        closeStoryModal();
    }
});





// Swiper2
const swiper2 = new Swiper('.mySwiper', {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.dk-next2',
    prevEl: '.dk-prev2',
  },
});

// Swiper3
const swiper3 = new Swiper('.swiper3', {
  slidesPerView: 8,
  spaceBetween: 10,
  navigation: {
    nextEl: '.dk3-next',
    prevEl: '.dk3-prev',
  },
  watchOverflow: true, 
});

const swiper4 = new Swiper('.swiper4', {
  slidesPerView: 10,
  spaceBetween: 1,
  navigation: {
    nextEl: '.dk-next4',
    prevEl: '.dk-prev4',
  },
  breakpoints: {
    0: {
      slidesPerView: 3,
    },
    576: {
      slidesPerView: 5,
    },
    768: {
      slidesPerView: 6,
    },
    992: {
      slidesPerView: 8,
    }
  },
  watchOverflow: true,
});
