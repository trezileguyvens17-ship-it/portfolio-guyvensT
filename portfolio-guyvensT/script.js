// Animation de transition entre sections
const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {
  link.addEventListener("click", e => {

    // Laisse passer les liens externes (CV, WhatsApp, mail)
    if(link.getAttribute("href").includes(".pdf") ||
       link.getAttribute("href").includes("wa.me") ||
       link.getAttribute("href").includes("mailto")){
      return;
    }

    e.preventDefault();
    const target = link.getAttribute("href");

    document.body.classList.add("fade-out");

    setTimeout(() => {
      window.location.hash = target;
      document.body.classList.remove("fade-out");
    }, 450);
  });
});


// Animation d'apparition des projets au scroll
const cards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
},{ threshold:0.2 });

cards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "all .6s ease";
  observer.observe(card);
});
