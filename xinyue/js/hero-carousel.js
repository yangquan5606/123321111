document.addEventListener("DOMContentLoaded", function () {
  var hero = document.querySelector(".hero-carousel");
  if (!hero) return;

  var slides = hero.querySelectorAll(".hero-slide");
  var dots = hero.querySelectorAll(".hero-dot");
  if (!slides.length) return;

  var slideFiles = [
    ["hero-slide-1.jpg", "hero-slide-1.png", "hero-slide-1.svg"],
    ["hero-slide-2.jpg", "hero-slide-2.png", "hero-slide-2.svg"],
    ["hero-slide-3.jpg", "hero-slide-3.png", "hero-slide-3.svg"]
  ];
  var interval = parseInt(hero.getAttribute("data-interval"), 10) || 3000;
  var current = 0;
  var timer = null;

  function setSlideBackground(slide, candidates, index) {
    if (index >= candidates.length) return;
    var file = candidates[index];
    var img = new Image();
    img.onload = function () {
      slide.style.backgroundImage = "url('../images/" + file + "')";
    };
    img.onerror = function () {
      setSlideBackground(slide, candidates, index + 1);
    };
    img.src = "../images/" + file;
  }

  slides.forEach(function (slide, i) {
    setSlideBackground(slide, slideFiles[i], 0);
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === current);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === current);
    });
  }

  function next() {
    goTo(current + 1);
  }

  function start() {
    stop();
    timer = setInterval(next, interval);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      goTo(i);
      start();
    });
  });

  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", start);

  goTo(0);
  start();
});
