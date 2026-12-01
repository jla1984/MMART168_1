const baseballs = document.querySelectorAll(".baseball");

baseballs.forEach((ball) => {

    // starting position
    let x = Math.random() * window.innerWidth;
    let y = Math.random() * window.innerHeight;

    // speed
    let dx = (Math.random() * 4) + 2;
    let dy = (Math.random() * 4) + 2;

    // randomly reverse direction
    if (Math.random() < 0.5) dx *= -1;
    if (Math.random() < 0.5) dy *= -1;

    function animate() {

        x += dx;
        y += dy;

        // bounce off left/right
        if (x <= 0 || x + ball.offsetWidth >= window.innerWidth) {
            dx = -dx;
        }

        // bounce off top/bottom
        if (y <= 0 || y + ball.offsetHeight >= window.innerHeight) {
            dy = -dy;
        }

        ball.style.left = x + "px";
        ball.style.top = y + "px";

        requestAnimationFrame(animate);
    }

    animate();
});