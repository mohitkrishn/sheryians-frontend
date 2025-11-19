const linemenu = document.querySelector(".menu-icon__cheeckbox");
const mobilelinks = document.querySelector(".mob-links");
const cursor = document.querySelector(".cursor");

const lerp = (x, y, a) => x * (1 - a) + y * a;

function checkboxStatus() {
    linemenu.addEventListener("change", () => {
        if (linemenu.checked) {
            gsap.to(mobilelinks, {
                width: "100%",
                duration: 0.8,
                ease: "power4.out"
            });
        } else {
            gsap.to(mobilelinks, {
                width: "0%",
                duration: 0.5,
                ease: "power4.out"
            });
        }
    });
}

function mouseMove(e) {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        ease: "power4.out",
        duration: 1
    });
}

window.addEventListener("mousemove", mouseMove);

