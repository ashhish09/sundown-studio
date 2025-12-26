// const scroll = new LocomotiveScroll({
//     el: document.querySelector('.main'),
//     smooth: true
// });

let elems = document.querySelectorAll(".elem-container .elem");
let img = document.querySelector(".elem-container .image");

elems.forEach((elem) => {
  elem.addEventListener("mouseenter", () => {
    let data = elem.getAttribute("data-img");
    img.style.backgroundImage = `url(${data})`;
  });
});


let imgg = document.querySelector(".page5 .right");
let textt = document.querySelectorAll(".page5 .left .active");
let textdata = document.querySelector(".page5 .left p");

textt.forEach((elem) => {
  elem.addEventListener("click", () => {
    console.log(elem);
    elem.classList.toggle("mzza");
    
    if (elem.id === "1") {
      textdata.textContent =
        "Our team works with our clients to refine an idea and concept into an executable design. We create a final design that encompasses the brand narrative to bring stories to life and provide end-to-end design solutions from concept, design, and architectural drawings to 3D renderings.";
            
      console.log(elem.classList);

      let data = elem.getAttribute("data-imggg");
      imgg.style.backgroundImage = `url(${data})`;
    } else if (elem.id === "2") {
      textdata.textContent =
        "Once we have a design, our production team takes the lead in bringing it to life. We manage all stages of the project, from build specifications and technical drawings to site surveys, vendor management, and 2D & 3D production. We have an extensive network of partners to meet each unique design and project need.";

      let data = elem.getAttribute("data-imggg");
      imgg.style.backgroundImage = `url(${data})`;
    } else {
      textdata.textContent =
        "We’re with you every step of the way, from the project initiation to launch day. Our production and design teams are onsite to direct and guide the process down to the last point of completion, ensuring success across the built space and experience.";

      let data = elem.getAttribute("data-imggg");
      imgg.style.backgroundImage = `url(${data})`;
    }
  });
});

  var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 60,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });



