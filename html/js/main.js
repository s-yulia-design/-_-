document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const navMobile = document.getElementById("nav-mobile");
  if (menuBtn && navMobile) {
    menuBtn.addEventListener("click", () => {
      navMobile.classList.toggle("open");
    });
    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navMobile.classList.remove("open"));
    });
  }

  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(bookingForm);
      const service = data.get("service");
      const date = data.get("date");
      const time = data.get("time");
      const name = data.get("name");
      const phone = data.get("phone");
      const pet = data.get("pet");
      const breed = data.get("breed");
      const comment = data.get("comment");

      const lines = [
        "Запись в PetLab studio",
        "",
        `Услуга: ${service}`,
        `Дата: ${date}, ${time}`,
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Питомец: ${pet}${breed ? ` (${breed})` : ""}`,
      ];
      if (comment) lines.push(`Комментарий: ${comment}`);

      const text = encodeURIComponent(lines.join("\n"));
      const waUrl = `https://wa.me/79918480338?text=${text}`;
      window.open(waUrl, "_blank");

      const success = document.getElementById("booking-success");
      if (success) {
        bookingForm.style.display = "none";
        success.style.display = "block";
      }
    });
  }
});
