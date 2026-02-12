// MODAL LOGIC
const frames = document.querySelectorAll(".organic-frame");
const modal = document.querySelector(".modal");
const modalImg = document.querySelector(".modal-img");
const close = document.querySelector(".close");

frames.forEach(frame => {
  frame.addEventListener("click", () => {
    const img = frame.querySelector("img");
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

close.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// SCROLL ACTIVE LINK (O efeito de acender os botões)
const sections = document.querySelectorAll("section, header");
const navLi = document.querySelectorAll(".navbar .menu li a");

window.addEventListener("scroll", () => {
  let current = "";
  
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    // 60px é um ajuste para o menu fixo
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((li) => {
    li.classList.remove("active");
    // Verifica se o href corresponde à seção atual
    if (li.getAttribute("href").includes(current)) {
      li.classList.add("active");
    }
  });
});

