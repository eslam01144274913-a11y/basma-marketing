const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector("#lead-form");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const business = String(data.get("business") || "").trim();
  const challenge = String(data.get("challenge") || "").trim();

  const message = [
    "مرحبًا بصمة، أريد طلب استشارة تسويقية.",
    `الاسم: ${name}`,
    `رقم الهاتف: ${phone}`,
    `نوع النشاط: ${business}`,
    challenge ? `التحدي: ${challenge}` : "",
  ].filter(Boolean).join("\n");

  const leads = JSON.parse(localStorage.getItem("basma-leads") || "[]");
  leads.push({ name, phone, business, challenge, createdAt: new Date().toISOString() });
  localStorage.setItem("basma-leads", JSON.stringify(leads));

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = "تم تجهيز طلبك...";

  window.open(`https://wa.me/201093140038?text=${encodeURIComponent(message)}`, "_blank", "noopener");

  setTimeout(() => {
    form.reset();
    button.disabled = false;
    button.innerHTML = 'أرسل طلب الاستشارة <span>←</span>';
  }, 700);
});
