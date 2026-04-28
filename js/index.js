document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelectorAll("input");
    const emailRegExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    let isFormValid = true;
    input.forEach((element) => {
      const parent = element.closest("div");
      const value = element.value.trim();
      parent.classList.remove("error-active");
      if (value.length === 0) {
        parent.classList.add("error-active");
        isFormValid = false;
      } else if (element.type === "email" && !emailRegExp.test(element.value)) {
        parent.classList.add("error-active");
        isFormValid = false;
      }
    });
    if (isFormValid) {
      const data = new FormData(e.target);
      const obj = Object.fromEntries(data.entries());
      fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(obj),
        headers: { "Content-type": "application/json; charset=UTF-8" },
      })
        .then((res) => res.json())
        .then((data) => {
          showNotification();
          console.log("Ответ сервера:", data);
          form.reset();
        });
    }
  });
  function showNotification() {
    const oldNotification = document.querySelector(".notification");
    if (oldNotification) oldNotification.remove();
    const messageContainer = document.createElement("div");
    messageContainer.textContent =
      "Thank you! Your request has been successfully submitted.";
    messageContainer.classList.add("notification");
    document.body.append(messageContainer);
    setTimeout(() => {
      messageContainer.style.opacity = "1";
      messageContainer.style.transform = "translateX(0)";
    }, 300);
    setTimeout(() => {
      messageContainer.style.opacity = "0";
      messageContainer.style.transform = "translateX(50%)";
      setTimeout(() => {
        messageContainer.remove();
      }, 500);
    }, 3000);
  }
});
