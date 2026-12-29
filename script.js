(() => {
  const control = document.getElementById('themeToggle');
  if (control) {
    try { control.checked = localStorage.getItem('theme') === 'dark'; } catch (_) {}
    control.addEventListener('change', () => {
      try { localStorage.setItem('theme', control.checked ? 'dark' : 'light'); } catch (_) {}
    });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
\n
/* Active navigation and theme transitions */

(() => {
    function initializeEffects() {
        const links = Array.from(
            document.querySelectorAll('nav a[href^="#"]')
        );

        const sections = links.map(link => ({
            link,
            section: document.getElementById(
                link.getAttribute("href").slice(1)
            )
        })).filter(item => item.section);

        const header = document.querySelector(".top");

        let scheduled = false;

        function updateNavigation() {
            const offset = header
                ? header.getBoundingClientRect().bottom + 20
                : 100;

            let active = null;

            for (const item of sections) {
                if (item.section.getBoundingClientRect().top <= offset) {
                    active = item.link;
                }
            }

            const height = document.documentElement.scrollHeight;

            if (
                height > window.innerHeight &&
                window.scrollY + window.innerHeight >= height - 5
            ) {
                active = sections.at(-1)?.link;
            }

            for (const { link } of sections) {
                if (link === active) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            }

            scheduled = false;
        }

        function scheduleUpdate() {
            if (!scheduled) {
                scheduled = true;
                requestAnimationFrame(updateNavigation);
            }
        }

        window.addEventListener(
            "scroll",
            scheduleUpdate,
            { passive: true }
        );

        window.addEventListener("resize", scheduleUpdate);

        updateNavigation();

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.documentElement.classList.add("effects-ready");
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeEffects
        );
    } else {
        initializeEffects();
    }
})();

/* End active navigation and theme transitions */
