/* SeasonpickCo — Noma memorial page */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Before / After comparison sliders ---------- */
  var compares = document.querySelectorAll("[data-compare]");
  compares.forEach(function (fig) {
    var range = fig.querySelector(".compare-range");
    var stage = fig.querySelector(".compare-stage");
    if (!range || !stage) return;

    function apply() {
      var v = Math.max(0, Math.min(100, parseFloat(range.value) || 0));
      fig.style.setProperty("--pos", v + "%");
      range.setAttribute("aria-valuetext", "Showing " + Math.round(v) + "% of the before photo and " + Math.round(100 - v) + "% of the after photo");
    }
    range.addEventListener("input", apply);
    range.addEventListener("change", apply);
    apply();
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Moving memory video ---------- */
  var video = document.getElementById("moving-memory");
  if (video) {
    if (reduce) {
      video.removeAttribute("autoplay");
      try { video.pause(); } catch (e) {}
    }
    // Some browsers block autoplay until visible — try playing once in view.
    var tryPlay = function () {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    };
    if ("IntersectionObserver" in window && !reduce) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { tryPlay(); } else { try { video.pause(); } catch (e) {} }
        });
      }, { threshold: 0.25 });
      vio.observe(video);
    }
  }

  /* ---------- Hero moving memory (the same clip, larger) ---------- */
  var heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    if (reduce) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.removeAttribute("loop");
      try { heroVideo.pause(); } catch (e) {}
    } else {
      var playHero = function () {
        var p = heroVideo.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      };
      playHero();
      if ("IntersectionObserver" in window) {
        var hio = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              playHero();
              hio.unobserve(heroVideo);
            }
          });
        }, { threshold: 0.2 });
        hio.observe(heroVideo);
      }
    }
  }
})();
