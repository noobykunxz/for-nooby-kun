document.addEventListener("DOMContentLoaded", () => {
    initLoadingScreen();
    initSmoothScroll();
    initScrollReveal();
    initGiftEnvelope();
    initLetterTypewriter();
    initHeroParallax();
    initCursorGlow();
});



function initLoadingScreen() {
    const percentEl = document.querySelector(".loading-percent");
    const progressEl = document.querySelector(".loading-progress");
    const loadingScreen = document.querySelector(".loading-screen");

    if (!percentEl || !progressEl || !loadingScreen) return;

    const labels = [
        "INITIALIZING",
        "DECRYPTING MESSAGE",
        "PREPARING SURPRISE",
        "LOADING MEMORIES",
        "ALMOST READY"
    ];
    const labelEl = document.querySelector(".loading-label");

    let value = 0;


    document.body.style.overflow = "hidden";

    const loading = setInterval(() => {
        value++;

        percentEl.textContent = value + "%";
        progressEl.style.width = value + "%";

        if (labelEl) {
            const step = Math.min(
                labels.length - 1,
                Math.floor((value / 100) * labels.length)
            );
            labelEl.textContent = labels[step];
        }

        if (value >= 100) {
            clearInterval(loading);


            setTimeout(() => {
                loadingScreen.classList.add("hidden");
                document.body.style.overflow = "";
            }, 450);
        }
    }, 20);

    loadingScreen.addEventListener("transitionend", () => {
        if (loadingScreen.classList.contains("hidden")) {
            loadingScreen.style.display = "none";
        }
    });
}



function initSmoothScroll() {
    const continueBtn = document.querySelector(".continue-btn");
    const aboutSection = document.querySelector(".about");
    const scrollDown = document.querySelector(".scroll-down");

    const scrollToNext = () => {
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    if (continueBtn) continueBtn.addEventListener("click", scrollToNext);
    if (scrollDown) scrollDown.addEventListener("click", scrollToNext);
}


function initScrollReveal() {
    const selectors = [
        ".about-card",
        ".about-index",
        ".thank-item",
        ".timeline-item",
        ".gift-box",
        ".letter-paper",
        ".ending-content"
    ];

    const elements = document.querySelectorAll(selectors.join(","));

    elements.forEach((el) => {
        el.classList.add("reveal-item");

        const siblingsOfSameClass = el.parentElement
            ? Array.from(el.parentElement.children).filter(c =>
                c.matches(el.className.split(" ").map(c2 => "." + c2).join(","))
            )
            : [el];
        const indexInGroup = siblingsOfSameClass.indexOf(el);
        el.style.transitionDelay = `${Math.max(0, indexInGroup) * 0.12}s`;
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
}



function initGiftEnvelope() {
    const giftBtn = document.querySelector(".gift-btn");
    const envelope = document.querySelector(".envelope");
    const letterSection = document.querySelector(".letter");

    if (!giftBtn || !envelope) return;

    giftBtn.addEventListener("click", () => {
        if (envelope.classList.contains("open")) return;

        envelope.classList.add("open");
        giftBtn.classList.add("is-hidden");


        if (letterSection) {
            letterSection.classList.add("unlocked");
        }


        setTimeout(() => {
            if (letterSection) {
                letterSection.scrollIntoView({ behavior: "smooth" });
            }
        }, 900);
    });
}



function initLetterTypewriter() {
    const lines = document.querySelectorAll(".letter-line");
    if (!lines.length) return;

    const originalTexts = [];
    lines.forEach((line) => {
        originalTexts.push(line.textContent);
        line.textContent = "";
    });

    let currentLineIndex = 0;
    let started = false;

    function typeLine(index) {
        if (index >= lines.length) return;

        const line = lines[index];
        const fullText = originalTexts[index];
        line.classList.add("typing");

        const cursor = document.createElement("span");
        cursor.className = "letter-cursor";
        line.appendChild(cursor);

        let charIndex = 0;
        const speed = 22;

        const typing = setInterval(() => {
            charIndex++;
            line.textContent = fullText.slice(0, charIndex);
            line.appendChild(cursor);

            if (charIndex >= fullText.length) {
                clearInterval(typing);
                cursor.remove();
                line.classList.remove("typing");
                line.classList.add("done");
                currentLineIndex++;

                setTimeout(() => typeLine(currentLineIndex), 220);
            }
        }, speed);
    }

    const letterSection = document.querySelector(".letter");
    if (!letterSection) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !started) {
                    started = true;
                    typeLine(0);
                    observer.disconnect();
                }
            });
        },
        { threshold: 0.2 }
    );

    observer.observe(letterSection);
}



function initHeroParallax() {
    const hero = document.querySelector(".hero");
    const floatingLight = document.querySelector(".floating-light");
    const grid = document.querySelector(".grid");

    if (!hero) return;

    hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        if (floatingLight) {
            floatingLight.style.transform =
                `translate(${x * 40}px, ${y * 40}px)`;
        }
        if (grid) {
            grid.style.transform =
                `translate(${x * -15}px, ${y * -15}px)`;
        }
    });

    hero.addEventListener("mouseleave", () => {
        if (floatingLight) floatingLight.style.transform = "translate(0,0)";
        if (grid) grid.style.transform = "translate(0,0)";
    });
}


function initCursorGlow() {
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        glow.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
        glow.style.opacity = "0";
    });


    function animateGlow() {
        currentX += (mouseX - currentX) * 0.12;
        currentY += (mouseY - currentY) * 0.12;
        glow.style.left = currentX + "px";
        glow.style.top = currentY + "px";
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

}