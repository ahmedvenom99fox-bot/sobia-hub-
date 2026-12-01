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
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    const captionEl = card.querySelector(".caption");
    const defaultText = captionEl ? captionEl.textContent.trim() : `صورة ${index + 1}`;
    const storageKey = `sobia_comment_${index}`;

    const box = document.createElement("div");
    box.className = "comment-box";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "comment-input";
    input.placeholder = "اكتب تعليقك هنا...";
    input.value = localStorage.getItem(storageKey) || "";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "comment-btn";
    saveBtn.textContent = "حفظ التعليق";

    const savedNote = document.createElement("p");
    savedNote.className = "saved-comment";
    if (input.value.trim()) {
      savedNote.textContent = `${defaultText} — ${input.value}`;
    }

    saveBtn.addEventListener("click", () => {
      const val = input.value.trim();
      if (val) {
        localStorage.setItem(storageKey, val);
        savedNote.textContent = `${defaultText} — ${val}`;
      } else {
        localStorage.removeItem(storageKey);
        savedNote.textContent = "";
      }
    });

    box.appendChild(input);
    box.appendChild(saveBtn);
    box.appendChild(savedNote);
    card.appendChild(box);
  });
});
