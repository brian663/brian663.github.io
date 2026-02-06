const navigationBar = document.querySelector(".navigation");
const navMenu = document.querySelector(".nav-menu");
const menuToggle = document.querySelector(".mobile-toggle");
const menuIcon = document.querySelector(".mobile-toggle i");


menuToggle.addEventListener("click", (e) => {
     e.preventDefault();
     navMenu.classList.toggle("open");
     menuIcon.classList.toggle("fa-bars");
     menuIcon.classList.toggle("fa-times");
});


document.addEventListener("click", (e) => {
     if (!navigationBar.contains(e.target)) {
          navMenu.classList.remove("open");
          menuIcon.classList.add("fa-bars");
          menuIcon.classList.remove("fa-times");
     }
});

const aboutBtn = document.getElementById("aboutMe");
aboutBtn.addEventListener("click", ()=>{
     window.location.href = "skills.html";
});
