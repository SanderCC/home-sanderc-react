/* The only JavaScript this site ships. ES5 on purpose, so old phones and laptops can run it. */
(function () {
    var root = document.documentElement;
    var config = document.currentScript.dataset;

    function each(selector, fn) {
        Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
    }
    function save(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            /* storage blocked */
        }
    }

    // Plain or technical explanations. CSS does the showing and hiding.
    var buttons = document.querySelectorAll("[data-explain]");
    function explain(mode) {
        // Text above the reader changes height: keep what they were reading in the same place.
        var bar = document.querySelector(".explain-bar");
        var anchor = null,
            top = 0;
        if (bar.getBoundingClientRect().top <= 0) {
            each("main h2, main h3", function (el) {
                var y = el.getBoundingClientRect().top;
                if (y > bar.offsetHeight && !anchor) {
                    anchor = el;
                    top = y;
                }
            });
        }
        root.classList.toggle("tech", mode === "tech");
        Array.prototype.forEach.call(buttons, function (b) {
            b.setAttribute("aria-pressed", String(b.dataset.explain === mode));
        });
        if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
    }
    Array.prototype.forEach.call(buttons, function (b) {
        b.addEventListener("click", function () {
            root.classList.add("switched"); // from now on the swap may animate
            explain(b.dataset.explain);
        });
    });

    each("a[data-lang]", function (a) {
        a.addEventListener("click", function () {
            save("lang", a.dataset.lang);
        });
    });

    each(".menu", function (menu) {
        menu.addEventListener("click", function (e) {
            if (e.target.closest && e.target.closest("a")) menu.open = false;
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && menu.open) {
                menu.open = false;
                menu.querySelector("summary").focus();
            }
        });
    });

    // Folded on phones, open on larger screens (760px, as in site.css).
    if (window.matchMedia) {
        var wide = matchMedia("(min-width: 760px)");
        var fold = function () {
            each(".fold", function (el) {
                el.open = wide.matches;
                el.querySelector("summary").tabIndex = wide.matches ? -1 : 0;
            });
        };
        fold();
        if (wide.addEventListener) wide.addEventListener("change", fold);
        else wide.addListener(fold);
    }

    // Once the header has scrolled away, the bar takes over its navigation.
    var bar = document.querySelector(".explain-bar");
    if (bar && window.IntersectionObserver) {
        new IntersectionObserver(function (entries) {
            var stuck = !entries[entries.length - 1].isIntersecting;
            bar.classList.toggle("stuck", stuck);
            if (!stuck) bar.querySelector(".menu").open = false;
        }).observe(document.querySelector(".site-header"));
    }

    function addScript(src, data) {
        var s = document.createElement("script");
        s.src = src;
        s.async = true;
        for (var key in data) s.dataset[key] = data[key];
        document.head.appendChild(s);
    }

    // Everything below waits until the page itself is done.
    function afterLoad() {
        // The first animation waits until the images are in too (see .calm in site.css).
        function calm() {
            setTimeout(function () {
                root.classList.add("calm");
            }, 600);
        }
        // Fetch the remaining images one by one, so they are ready before anyone scrolls to them.
        var connection = navigator.connection || {};
        if (!connection.saveData) {
            var queue = Array.prototype.slice.call(document.querySelectorAll('img[loading="lazy"]'));
            (function next() {
                var img = queue.shift();
                if (!img) return calm();
                if (!img.getClientRects().length) return next(); // not shown at this width
                if (img.complete && img.currentSrc) return next();
                img.addEventListener("load", next, { once: true });
                img.addEventListener("error", next, { once: true });
                img.loading = "eager";
            })();
        } else calm();
        if (location.hostname !== "sanderc.net" && location.hostname !== "www.sanderc.net") return;
        if (config.tracesEndpoint && config.tracesKey) {
            addScript(config.tracesEndpoint + "/browser/traces.js", {
                endpoint: config.tracesEndpoint,
                key: config.tracesKey,
                service: "sanderc.net website",
                visitors: "cookieless", // stores nothing on the device, so no cookie banner is needed
            });
        }
    }
    function whenIdle() {
        if (window.requestIdleCallback) requestIdleCallback(afterLoad, { timeout: 2000 });
        else setTimeout(afterLoad, 300);
    }
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle);
})();
