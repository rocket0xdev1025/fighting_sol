(function () {
  "use strict";

  var cfg = typeof AOP_CONFIG !== "undefined" ? AOP_CONFIG : {};

  document.addEventListener("DOMContentLoaded", function () {
    applyConfig();
    initNav();
    initCopyContract();
    initHeroVideo();
    initEmbers();
    initScrollReveal();
    initParallax();
    initWallPulse();
  });

  function applyConfig() {
    document.querySelectorAll("[data-symbol]").forEach(function (el) {
      el.textContent = cfg.symbol || "$AOP";
    });

    document.querySelectorAll("[data-pump-link]").forEach(function (el) {
      el.href = getPumpSwapUrl();
    });

    document.querySelectorAll("[data-chart-link]").forEach(function (el) {
      el.href = getDexScreenerUrl();
    });

    document.querySelectorAll("[data-x-link]").forEach(function (el) {
      el.href = cfg.xUrl || "#";
    });

    document.querySelectorAll("[data-tg-link]").forEach(function (el) {
      el.href = cfg.tgUrl || "#";
    });

    var display = document.getElementById("contractDisplay");
    if (display) {
      var mint = cfg.contractAddress;
      display.textContent = mint || "Contract coming soon";
      display.dataset.full = mint || "";
    }

    var iframe = document.getElementById("dexscreener-embed");
    var placeholder = document.getElementById("chartPlaceholder");
    var embedUrl = getDexScreenerEmbedUrl();

    if (iframe && embedUrl) {
      iframe.src = embedUrl;
      iframe.hidden = false;
      if (placeholder) placeholder.hidden = true;
    }
  }

  function initNav() {
    var nav = document.getElementById("mainNav");
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("navMenu");
    if (!nav || !toggle || !menu) return;

    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCopyContract() {
    var btn = document.getElementById("copyContract");
    var display = document.getElementById("contractDisplay");
    if (!btn || !display) return;

    btn.addEventListener("click", function () {
      var full = display.dataset.full;
      if (!full) return;

      navigator.clipboard.writeText(full).then(function () {
        btn.classList.add("copied");
        btn.querySelector("span").textContent = "Copied";
        setTimeout(function () {
          btn.classList.remove("copied");
          btn.querySelector("span").textContent = "Copy CA";
        }, 2000);
      });
    });
  }

  function initHeroVideo() {
    var video = document.getElementById("heroVideo");
    if (!video) return;

    video.playbackRate = 0.9;

    var tryPlay = function () {
      video.play().catch(function () {
        document.addEventListener(
          "click",
          function () {
            video.play();
          },
          { once: true }
        );
      });
    };

    if (video.readyState >= 2) tryPlay();
    else video.addEventListener("loadeddata", tryPlay);
  }

  function initEmbers() {
    var canvas = document.getElementById("emberCanvas");
    if (!canvas) return;

    var ctx = canvas.getContext("2d");
    var particles = [];
    var w, h;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      var count = Math.min(120, Math.floor(w / 12));
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -(Math.random() * 1.2 + 0.4),
          life: Math.random(),
          hue: Math.random() > 0.3 ? 18 : 42,
        };
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 0.004;
        if (p.y < -10 || p.life > 1) {
          p.x = Math.random() * w;
          p.y = h + 10;
          p.life = 0;
          p.vy = -(Math.random() * 1.2 + 0.4);
        }

        var alpha = (1 - p.life) * 0.75;
        var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, "hsla(" + p.hue + ", 100%, 62%, " + alpha + ")");
        grad.addColorStop(
          0.5,
          "hsla(" + p.hue + ", 90%, 45%, " + alpha * 0.4 + ")"
        );
        grad.addColorStop(1, "hsla(" + p.hue + ", 80%, 30%, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;

    var els = document.querySelectorAll(".reveal");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initParallax() {
    var layers = document.querySelectorAll("[data-parallax]");
    if (!layers.length) return;

    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        layers.forEach(function (layer) {
          var speed = parseFloat(layer.dataset.parallax) || 0.15;
          layer.style.transform = "translate3d(0, " + y * speed + "px, 0)";
        });
      },
      { passive: true }
    );
  }

  function initWallPulse() {
    var walls = document.querySelectorAll(".wall-divider");
    walls.forEach(function (wall, i) {
      wall.style.animationDelay = i * 0.4 + "s";
    });
  }
})();
