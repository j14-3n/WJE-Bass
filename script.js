const recording = document.getElementById("Bottesini Concerto No. 2");
const mpyo = document.getElementById("MPYO");
const mpyoDialog = document.getElementById("MPYO pieces");
const nso = document.getElementById("NSO");
const nsoDialog = document.getElementById("NSO pieces");
const ayo = document.getElementById("AYO 2026");
const ayoDialog = document.getElementById("AYO pieces");
const rondoFest = document.getElementById("RondoFest 2026");

recording.addEventListener('click', () => {
    window.open("https://youtu.be/omnOlnuYATU?si=aLioXoONv6D1Mw9G", "_blank");
}); 

mpyo.addEventListener('click', () => {
    mpyoDialog.showModal();
});

nso.addEventListener('click', () => {
    nsoDialog.showModal();
});

mpyoDialog.addEventListener('click', (event) => {
    if (event.target === mpyoDialog) {
        mpyoDialog.close();
    }
});

nsoDialog.addEventListener('click', (event) => {
    if (event.target === nsoDialog) {
        nsoDialog.close();
    }
});

ayo.addEventListener('click', () => {
    ayoDialog.showModal();
});

ayoDialog.addEventListener('click', (event) => {
    if (event.target === ayoDialog) {
        ayoDialog.close();
    }
});

rondoFest.addEventListener('click', () => {
    window.open("https://youtu.be/psFL0TqrJ7k?si=k8giYrA059NaqYqX", "_blank");
});

document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        root: null,       // Uses the browser viewport
        rootMargin: '0px',
        threshold: 0.15   // Triggers when 15% of the section is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Scrolled INTO view: Fade up and in
                entry.target.classList.add('is-visible');
            } else {
                // Scrolled AWAY: Remove class to fade back out / reset 
                // (Delete this 'else' block if you only want it to animate once)
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    // Target your section
    const section = document.querySelector('.fade-section');
    observer.observe(section);
});

document.addEventListener("DOMContentLoaded", function() {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                // Optional: remove class if you want it to fade out when scrolling away
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.2 // Triggers when 20% of the section is visible
    });

    document.querySelectorAll('.scroll-section').forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("menu-open-btn");
    const closeBtn = document.getElementById("menu-close-btn");
    const drawer = document.getElementById("nav-drawer");
    const triggerBtns = document.querySelectorAll(".dropdown-trigger-btn");
    const navLinks = document.querySelectorAll(".nav-link, .dropdown-link");

    function openDrawer() {
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
    }

    function closeDrawer() {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    // Close the drawer right after clicking a navigation or sub-menu link
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeDrawer();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
            closeDrawer();
        }
    });

    // Sub-menu toggle button remains intact
    triggerBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const parentItem = btn.closest(".nav-item");
            parentItem.classList.toggle("is-open");
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const audio = document.getElementById("bg-music");
    const playPauseBtn = document.getElementById("play-pause-btn");
    const seekBar = document.getElementById("seek-bar");
    const volumeBar = document.getElementById("volume-bar");
    const currentTimeEl = document.getElementById("current-time");
    const durationEl = document.getElementById("duration");

    if (!audio) {
        console.error("Missing <audio id='bg-music'> element.");
        return;
    }

    if (volumeBar) {
        audio.volume = volumeBar.value;
    }

    let userPaused = false;
    let musicStarted = false;

    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    }

    function cleanupStartListeners() {
        window.removeEventListener("scroll", startMusic);
        window.removeEventListener("wheel", startMusic);
        document.removeEventListener("scroll", startMusic, true);
        document.removeEventListener("click", startMusic);
        document.removeEventListener("touchstart", startMusic);
    }

    function startMusic() {
        if (musicStarted || userPaused || !audio.paused) return;

        audio.play().then(() => {
            musicStarted = true;
            if (playPauseBtn) playPauseBtn.textContent = "⏸";
            cleanupStartListeners();
        }).catch((err) => {
            console.warn("Playback blocked or failed:", err);
        });
    }

    // Listen on window, capturing inner scroll containers (true), wheel, click, and touch
    window.addEventListener("scroll", startMusic, { passive: true });
    window.addEventListener("wheel", startMusic, { passive: true });
    document.addEventListener("scroll", startMusic, { passive: true, capture: true });
    document.addEventListener("click", startMusic);
    document.addEventListener("touchstart", startMusic, { passive: true });

    // Play / Pause Button
    if (playPauseBtn) {
        playPauseBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (audio.paused) {
                audio.play().then(() => {
                    playPauseBtn.textContent = "⏸";
                    userPaused = false;
                    musicStarted = true;
                    cleanupStartListeners();
                }).catch((err) => {
                    console.warn("Play button failed:", err);
                });
            } else {
                audio.pause();
                playPauseBtn.textContent = "▶";
                userPaused = true;
            }
        });
    }

    // Update timeline
    audio.addEventListener("timeupdate", () => {
        if (audio.duration && seekBar && currentTimeEl) {
            seekBar.value = (audio.currentTime / audio.duration) * 100;
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });

    // Load total duration
    audio.addEventListener("loadedmetadata", () => {
        if (durationEl) {
            durationEl.textContent = formatTime(audio.duration);
        }
    });

    // Scrub timeline
    if (seekBar) {
        seekBar.addEventListener("input", () => {
            if (audio.duration) {
                audio.currentTime = (seekBar.value / 100) * audio.duration;
            }
        });
    }

    // Adjust volume
    if (volumeBar) {
        volumeBar.addEventListener("input", () => {
            audio.volume = volumeBar.value;
        });
    }
});
