const items = document.querySelectorAll(".item");

if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(i => obs.observe(i));
} else {
  items.forEach(i => i.classList.add("show"));
}

// الفيديو الواحد بس يشتغل: لو شغّلت فيديو يوقف التاني
document.querySelectorAll("video").forEach(v => {
  v.addEventListener("play", () => {
    document.querySelectorAll("video").forEach(o => { if (o !== v) o.pause(); });
  });
});
