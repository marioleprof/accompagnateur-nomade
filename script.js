const photos = [
  {file:"IMG_8566.jpg",type:"group",period:"Date et lieu non indiqués",caption:"Voyage de groupe · Devant un pavillon",alt:"Deux voyageurs posent devant un pavillon à plusieurs étages"},
  {file:"IMG_8488.jpg",type:"group",period:"10–19 mai 2011",caption:"Croisière de groupe · Norwegian Jewel",alt:"Groupe de voyageurs devant le paquebot Norwegian Jewel"},
  {file:"IMG_8490.jpg",type:"group",period:"9–19 mai 2012",caption:"Croisière de groupe · Explorer of the Seas",alt:"Groupe de voyageurs devant le paquebot Explorer of the Seas"},
  {file:"IMG_8491.jpg",type:"group",period:"30 avril–9 mai 2013",caption:"Croisière · Carnival Splendor",alt:"Groupe de voyageurs devant le Carnival Splendor"},
  {file:"IMG_8492.jpg",type:"group",period:"22 septembre–7 octobre 2013",caption:"Voyage de groupe · Grèce",alt:"Groupe de voyageurs devant l’Acropole en Grèce"},
  {file:"IMG_8494.jpg",type:"group",period:"21 septembre–5 octobre 2014",caption:"Voyage de groupe · Barcelone et Tossa de Mar",alt:"Groupe de voyageurs devant un autobus touristique à Barcelone"},
  {file:"IMG_8496.jpg",type:"group",period:"25 septembre–10 octobre 2015",caption:"Voyage de groupe · Italie",alt:"Groupe de voyageurs à Santa Maria di Castellabate en Italie"},
  {file:"IMG_8497.jpg",type:"group",period:"20–30 avril 2016",caption:"Croisière · Norwegian Gem",alt:"Groupe de voyageurs devant le Norwegian Gem et la ville de New York"},
  {file:"IMG_8498.jpg",type:"group",period:"15–22 avril 2018",caption:"Croisière · Rhapsody of the Seas",alt:"Groupe de voyageurs à bord du Rhapsody of the Seas"},
  {file:"IMG_8499.jpg",type:"group",period:"17–28 avril 2015",caption:"Croisière · Grandeur of the Seas",alt:"Groupe de voyageurs devant le Grandeur of the Seas"},
  {file:"IMG_8500.jpg",type:"group",period:"9–19 mai 2019",caption:"Croisière · Anthem of the Seas",alt:"Groupe de voyageurs devant l’Anthem of the Seas"},
  {file:"IMG_8501.jpg",type:"group",period:"15–22 avril 2017",caption:"Croisière de groupe · Adventure of the Seas",alt:"Groupe de voyageurs à bord de l’Adventure of the Seas"},
  {file:"IMG_8502.jpg",type:"group",period:"23 octobre–3 novembre 2023",caption:"Voyage de groupe · Dubaï et Abou Dabi",alt:"Groupe sur une plage à Dubaï avec le Burj Al Arab en arrière-plan"},
  {file:"IMG_8503.jpg",type:"group",period:"11–22 janvier 2024",caption:"Voyage GoDubaï · dunes du désert",alt:"Groupe de voyageurs dans les dunes du désert des Émirats"},
  {file:"IMG_8504.jpg",type:"group",period:"31 octobre–11 novembre 2025",caption:"Voyage de groupe · Dubaï et Abou Dabi",alt:"Groupe de voyageurs devant le Dubai Frame"},
  {file:"IMG_8506.jpg",type:"group",period:"Lieu déduit de la scène",caption:"Groupe à Dubaï · Burj Khalifa",alt:"Groupe de voyageurs devant le Burj Khalifa"},
  {file:"IMG_8509.jpg",type:"group",period:"Lieu déduit de la scène",caption:"Groupe à Dubaï · Museum of the Future",alt:"Groupe de voyageurs devant le Museum of the Future à Dubaï"},
  {file:"IMG_8510.jpg",type:"group",period:"Avril 2024",caption:"Voyage GoDubaï · Dubaï et Abou Dabi",alt:"Groupe de voyageurs devant une sculpture argentée aux Émirats"},
  {file:"IMG_8511.jpg",type:"group",period:"Lieu déduit de la scène",caption:"Groupe devant le Dubai Frame",alt:"Groupe de voyageurs devant le Dubai Frame à Dubaï"},
  {file:"IMG_8514.jpg",type:"group",period:"Lieu déduit de la scène",caption:"Groupe au Dubai Miracle Garden",alt:"Groupe de voyageurs devant une grande sculpture végétale à Dubai Miracle Garden"},
  {file:"IMG_8480.jpg",type:"mario",period:"Date et lieu non indiqués",caption:"Jardin d’inspiration chinoise",alt:"Mario devant un pavillon dans un jardin de style chinois"},
  {file:"IMG_8482.jpg",type:"mario",period:"Date et lieu non indiqués",caption:"Portrait en tenue de voyage",alt:"Portrait de Mario portant un keffieh, avec un paysage désertique en arrière-plan"},
  {file:"IMG_8483.jpg",type:"mario",period:"Contexte GoDubaï · lieu exact non indiqué",caption:"Mario, en voyage",alt:"Portrait de Mario portant une casquette GoDubaï"},
  {file:"IMG_8484.jpg",type:"mario",period:"Dublin · date non indiquée",caption:"The Brazen Head",alt:"Mario au pub The Brazen Head à Dublin"},
  {file:"IMG_8485.jpg",type:"mario",period:"Irlande · date non indiquée",caption:"Rencontre de groupe en ville",alt:"Mario et un groupe de voyageurs dans une rue irlandaise"},
  {file:"IMG_8486.jpg",type:"mario",period:"Abou Dabi · site exact non confirmé",caption:"Architecture de mosquée",alt:"Mario devant une mosquée à Abou Dabi"},
  {file:"IMG_8487.jpg",type:"mario",period:"Abou Dabi · date non indiquée",caption:"La ville et ses tours",alt:"Mario devant les tours modernes d’Abou Dabi"},
  {file:"IMG_8515.jpg",type:"mario",period:"Chine · date et ville non confirmées",caption:"Une pagode en visite",alt:"Mario devant une pagode à plusieurs étages en Chine"},
  {file:"IMG_8516.jpg",type:"mario",period:"Abou Dabi · lieu déduit du paysage",caption:"Le paysage urbain d’Abou Dabi",alt:"Tours modernes d’Abou Dabi derrière Mario"},
  {file:"IMG_8517.jpg",type:"mario",period:"Abou Dabi · lieu déduit du paysage",caption:"Une escale à Abou Dabi",alt:"Mario devant des gratte-ciel d’Abou Dabi"}
];

const gallery = document.querySelector("#gallery-grid");
function renderPhotos(filter="all") {
  gallery.replaceChildren();
  photos.filter(photo => filter === "all" || photo.type === filter).forEach(photo => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    figure.innerHTML = `<img src="assets/photos/${photo.file}" alt="${photo.alt}" loading="lazy"><figcaption><span>${photo.period}</span>${photo.caption}</figcaption>`;
    gallery.append(figure);
  });
}
renderPhotos();

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-pressed", "false"); });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  renderPhotos(button.dataset.filter);
}));

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("open");
}));

document.querySelectorAll("[data-trip]").forEach(link => link.addEventListener("click", () => {
  const select = document.querySelector("#sujet");
  if (link.dataset.trip.startsWith("Sri Lanka")) select.value = "Sri Lanka";
  if (link.dataset.trip.startsWith("Irlande")) select.value = "Irlande";
  if (link.dataset.trip.startsWith("Dubaï")) select.value = "Dubaï";
}));

const contactForm = document.querySelector("#contact-form");
const contactSubmit = contactForm.querySelector(".submit-button");
const contactStatus = document.querySelector("#contact-status");

contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (contactSubmit.disabled) return;

  const data = new FormData(contactForm);
  if (!data.get("access_key").trim()) {
    contactStatus.textContent = "Le formulaire est temporairement indisponible. Vous pouvez joindre Mario par courriel ci-dessous.";
    return;
  }

  data.set("subject", `Demande d’information — ${data.get("sujet")}`);
  contactSubmit.disabled = true;
  contactStatus.textContent = "Envoi en cours…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
      signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) {
      throw new Error("Le service a refusé la demande.");
    }

    contactForm.reset();
    contactStatus.textContent = "Merci! Votre demande a été envoyée à Mario.";
  } catch {
    contactStatus.textContent = "L’envoi n’a pas pu être confirmé. Vous pouvez réessayer ou joindre Mario par courriel ci-dessous.";
  } finally {
    clearTimeout(timeout);
    contactSubmit.disabled = false;
  }
});
