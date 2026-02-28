let scrollTop = document.querySelector('.scroll-top');

// window.onscroll = () =>{
//     if(window.scrollY > 250){
//         scrollTop.style.display = 'initial';
//     }else{
//         scrollTop.style.display = 'none';
//     }
// }

var swiper = new Swiper(".product-slider", {
  loop: false,
  spaceBetween: 30,
  // autoplay:{
  //     delay: 7500,
  //     disanleOnInteraction: false,
  // },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    250: {
      slidesPerView: 2,
    },
    350: {
      slidesPerView: 3,
    },
    500: {
      slidesPerView: 4,
    },
    600: {
      slidesPerView: 5,
    },
    750: {
      slidesPerView: 6,
    },
    950: {
      slidesPerView: 7,
    },
    1100: {
      slidesPerView: 8,
    },
    1200: {
      slidesPerView: 9,
    },
  },
});
// var swiper = new Swiper(".product-slider2", {
//     loop:false,
//     spaceBetween: 20,
//     breakpoints: {
//       0: {
//         slidesPerView: 1,
//       },
//       400: {
//         slidesPerView: 2,
//       },
//       700: {
//         slidesPerView: 3,
//       },
//       1020: {
//         slidesPerView: 4,
//       },
//     },
//   });

var swiper = new Swiper('.product-slider2', {
  slidesPerView: 5,
  spaceBetween: 15,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    350: {
      slidesPerView: 2,
    },
    680: {
      slidesPerView: 3,
    },
    1000: {
      slidesPerView: 4,
    },
    1150: {
      slidesPerView: 5,
    },
    1300: {
      slidesPerView: 6,
    },
  },
  direction: getDirection(),
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  on: {
    resize: function () {
      swiper.changeDirection(getDirection());
    },
  },
  
});

function getDirection() {
  var windowWidth = window.innerWidth;
  var direction = window.innerWidth <= 0 ? 'vertical' : 'horizontal';

  return direction;
}


//discount slider start
var swiper = new Swiper(".mySwiper", {
  spaceBetween: 40,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  // autoplay: {
  //   delay: 3000,
  //   disanleOnInteraction: false,
  // },
});



document.addEventListener('DOMContentLoaded', function() {
  // Attach click event listeners to all buttons with the class 'navigate-btn'
  document.querySelectorAll('.navigate-btn').forEach(button => {
    button.addEventListener('click', function() {
      // Get the data-section attribute value from the clicked button
      const sectionId = button.getAttribute('data-section');
      
      // Navigate to the second page with the specified section anchor
      window.location.href = `best of ele.html#${sectionId}`;
    });
  });
});

// electronic section javascript start

let leftbutton1 = document.getElementById("leftbtn1")
let rightbutton1 = document.getElementById("rightbtn1")
let container1 = document.getElementById("tolast1")


leftbutton1.addEventListener("click", function(){
  console.log("click left");
  container1.style.transform = "translateX(0%)";
  leftbutton1.style.display = "none";
  rightbutton1.style.display = "block";
});
rightbutton1.addEventListener("click", function(){
  console.log("click right");
  container1.style.transform = "translateX(-34%)";
  leftbutton1.style.display = "block";
  rightbutton1.style.display = "none";
});

// electronic section javascript over


// beauty section javascript over

let leftbutton2 = document.getElementById("leftbtn2")
let rightbutton2 = document.getElementById("rightbtn2")
let container2 = document.getElementById("tolast2")


leftbutton2.addEventListener("click", function(){
  console.log("click left");
  container2.style.transform = "translateX(0%)";
  leftbutton2.style.display = "none";
  rightbutton2.style.display = "block";
});
rightbutton2.addEventListener("click", function(){
  console.log("click right");
  container2.style.transform = "translateX(-34%)";
  leftbutton2.style.display = "block";
  rightbutton2.style.display = "none";
});

// beauty section javascript over 


// sport section javascript start

let leftbutton3 = document.getElementById("leftbtn3")
let rightbutton3 = document.getElementById("rightbtn3")
let container3 = document.getElementById("tolast3")


leftbutton3.addEventListener("click", function(){
  console.log("click left");
  container3.style.transform = "translateX(0%)";
  leftbutton3.style.display = "none";
  rightbutton3.style.display = "block";
});

rightbutton3.addEventListener("click", function(){
  console.log("click right");
  container3.style.transform = "translateX(-34%)";
  leftbutton3.style.display = "block";
  rightbutton3.style.display = "none";
});

// sport section javascript over
