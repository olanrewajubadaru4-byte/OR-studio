document.addEventListener("DOMContentLoaded", function() {

    const welcomeBtn = document.getElementById("welcomeBtn");

    if (welcomeBtn) {
        welcomeBtn.addEventListener("click", function() {
            alert("Thanks for visiting my portfolio!");
        });
    }

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        backToTop.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    const revealElements = document.querySelectorAll(
        "#about, #skills, #projects, #contact"
    );

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {
        element.classList.add("reveal");
        observer.observe(element);
    });

});