<script>
const navbar = document.querySelector(".navbar");
const darkSection = document.querySelector(".advantages");

window.addEventListener("scroll", () => {
    if (!navbar || !darkSection) return;

    const top = darkSection.getBoundingClientRect().top;

    if (top <= 100) {
        navbar.classList.add("dark-nav");
    } else {
        navbar.classList.remove("dark-nav");
    }
});
</script>
<script>
    const routeAnimation = document.querySelector('.route-animation');

    if (routeAnimation) {
    setInterval(() => {
      routeAnimation.classList.remove('animate');

      setTimeout(() => {
        routeAnimation.classList.add('animate');
      }, 300);
    }, 9000);

    setTimeout(() => {
    routeAnimation.classList.add('animate');
    }, 1000);
}
</script>

