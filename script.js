// Menu button on small screens. Without JavaScript the links simply stay visible.
document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Hero chart: loop only while it is on screen, with a button to pause it.
const figure = document.querySelector(".figure");
if (figure) {
  const pauseButton = figure.querySelector(".pause");
  let visible = false;
  let paused = false;
  const update = () => figure.classList.toggle("play", visible && !paused);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }, { threshold: 0.3 }).observe(figure);

  pauseButton.hidden = false;
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    pauseButton.classList.toggle("paused", paused);
    pauseButton.setAttribute("aria-label", paused ? "Play chart animation" : "Pause chart animation");
    update();
  });
}

// Contact form: count characters, then send without leaving the page.
const form = document.querySelector("#contact-form");
if (form) {
  const note = form.elements.message;
  const count = form.querySelector(".count");
  const status = form.querySelector(".form-status");
  const sendButton = form.querySelector("button");
  const showCount = () => {
    const left = note.maxLength - note.value.length;
    count.textContent = `${left} ${left === 1 ? "character" : "characters"} left`;
  };
  note.addEventListener("input", showCount);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sendButton.disabled) return;
    for (const field of [form.elements.name, note]) field.value = field.value.trim();
    if (!form.reportValidity()) return;

    form.elements.subject.value = `Website Connection Request from ${form.elements.name.value}`;
    sendButton.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Not sent");
      form.reset();
      count.textContent = `Up to ${note.maxLength} characters`;
      status.textContent = "Thank you. Your message is on its way to me.";
    } catch {
      status.textContent = "Sorry, your message didn’t send. Please try again, or reach me on LinkedIn.";
    } finally {
      sendButton.disabled = false;
    }
  });
}

// Résumé page: the button opens the print dialog.
const printButton = document.querySelector("[data-print]");
if (printButton) {
  printButton.addEventListener("click", () => window.print());
}
