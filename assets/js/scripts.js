// testimonial-slider
$('.testimonial-slider').slick({
  dots: false,
  infinite: false,
  speed: 800,
  slidesToShow: 3,
  slidesToScroll: 1,
  nextArrow: document.querySelector('.next'),
  prevArrow: document.querySelector('.prev'),
  responsive: [
    {
      breakpoint: 1499,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
      }
    },
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});


// slick slider for marque
$('.marqueSlider').slick({
  speed: 10000,
  autoplay: true,
  autoplaySpeed: 0,
  centerMode: true,
  cssEase: 'linear',
  slidesToShow: 1,
  slidesToScroll: 1,
  variableWidth: true,
  infinite: true,
  initialSlide: 1,
  arrows: false,
  buttons: false,
  draggable: false,
  pauseOnHover: false,
  pauseOnFocus: false,
});

// menu-bar-css
$('.bar').on('click', function(){
  $('.sidebar-collapse').toggleClass('show');
});



// GSAP
// sidebar
let sidebar = document.querySelectorAll('.sidebar')
sidebar.forEach(wrapper => {
  // sidebar background change
  if (document.querySelector(".info")) {  
    ScrollTrigger.create({
      trigger: ".info",
      start: "top center",
      onEnter: () => {
        wrapper.classList.add('light-bg')
      },
      onLeaveBack: () => {
        wrapper.classList.remove('light-bg')
      }
    })
  }


// mobile sidebar 
let bar = wrapper.querySelector('.bar');
let sidebarMobile = wrapper.querySelectorAll(".sidebar-menu li, .sidebar-bottom .txt, .sidebar-bottom .logo")
bar.addEventListener('click', ()=>{
  gsap.fromTo(sidebarMobile,
    {
      y: 50,
      opacity: 0,
    }, 
    {
      y: 0, 
      opacity: 1,
      stagger: .15, 
      duration: .5,
    }
  );  
})

// menu click change active
const slideMenus = wrapper.querySelectorAll('.sidebar-menu li')
slideMenus.forEach(menu => {
  menu.addEventListener('click', ()=>{
    for (let i = 0; i < slideMenus.length; i++) {
      slideMenus[i].querySelector("a").classList.remove('active')
    }
    menu.querySelector("a").classList.add('active')
  })
});
  
});



// hero text animation
if (document.querySelector(".hero-text")) {
  let heroText = new SplitType(".hero-text", {types: 'lines, words'});
  gsap.fromTo(heroText.words,
    {y: "100%"}, 
    {
      y: "0%", 
      stagger: .025, 
      duration: .8,
      scrollTrigger:{
        trigger: ".hero-area",
        start: "top center",
      },
      onComplete: ()=> SplitType.revert(".hero-text")
    }
  );
  
}

// sidebar text animation
let sidebarItem = document.querySelectorAll('.sidebar-bottom > div, .sidebar-menu');
gsap.fromTo(sidebarItem,
  {
    y: 50,
    opacity: 0,
  }, 
  {
    y: 0, 
    opacity: 1,
    stagger: .5, 
    duration: .5,
  }
);


//animationItem
let animationItem = gsap.utils.toArray(".info-textBlk, .service-item, .accordion-item, .btn-wrapper, .area-title, .status-item, .partners-grid, .section-title, .project-item, .footer-layout-inner, .founder, .footer-bottom")
animationItem.forEach(item => {
  gsap.fromTo(item,
    {
      y: 50 + item.clientHeight / 5,
      opacity: 0,
    }, 
    {
      y: 0, 
      opacity: 1,
      duration: .8,
      scrollTrigger:{
        trigger: item,
        start: "50 bottom",
      },
    }
  );
});

// industries
let industriesItem = gsap.utils.toArray(".industries-item")
industriesItem.forEach(item => {
  let parent = item.closest('.industries-wrapper')
  gsap.fromTo(item,
    {
      opacity: 0,
    }, 
    {
      duration: 1.5,
      opacity: 1,
      scrollTrigger:{
        trigger: parent,
        start: "50 bottom",
      },
    }
  );
});

let industriesLine = gsap.utils.toArray(".industries-line")
industriesLine.forEach(item => {
  let parent = item.closest('.industries-wrapper')
  gsap.fromTo(item,
    {
      width: "0%",
    }, 
    {
      ease: Power1. easeInOut,
      duration: 1,
      width: "100%",
      scrollTrigger:{
        trigger: parent,
        start: "100 bottom",
      },
    }
  );
});


// side bar menu animation





// FOLLOW MOUSE POITER CIRCLE ==========>
if (document.getElementById('mouse-follower')) {
  document.addEventListener('DOMContentLoaded', () => {
    let mousePosX = 0,
        mousePosY = 0,
        mouseCircle = document.getElementById('mouse-follower');
  
    document.onmousemove = (e) => {
        mousePosX = e.clientX;
        mousePosY = e.clientY;
    }
    window.onmouseover = (e) => {
      if (e.target.closest('.project-item')) {
        mouseCircle.classList.add('active')
      }
    }
    window.onmouseout = (e) => {
      console.log(e.target, !e.target.closest('.project-item'));
      if (e.target.closest('.project-item')) {
        mouseCircle.classList.remove('active')
      }
    }
  
    let delay = 5,
        revisedMousePosX = 0,
        revisedMousePosY = 0;
  
  
    function delayMouseFollow() {
        requestAnimationFrame(delayMouseFollow);
  
        revisedMousePosX += (mousePosX - revisedMousePosX) / delay;
        revisedMousePosY += (mousePosY - revisedMousePosY) / delay; 
  
        mouseCircle.style.left = revisedMousePosX + 'px';
        mouseCircle.style.top = revisedMousePosY + 'px';
    }
    delayMouseFollow();
  });
}