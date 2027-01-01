// رقم واتساب درر
const WA_NUMBER = "96893885851";

// روابط واتساب مع رسالة جاهزة
document.querySelectorAll(".wa-link").forEach((link) => {
  const msg = link.dataset.msg;
  link.href = `https://wa.me/${WA_NUMBER}` + (msg ? `?text=${encodeURIComponent(msg)}` : "");
});

// قائمة الجوال
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// السنة الحالية
document.getElementById("year").textContent = new Date().getFullYear();
