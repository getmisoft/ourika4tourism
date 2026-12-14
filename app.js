const guides = [
  {
    id: 1,
    name: "Youssef Amrani",
    role: "Guide montagne certifié",
    languages: ["Français", "Anglais", "Tamazight"],
    rating: 4.9,
    reviews: 86,
    price: 450,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
    experience: "8 ans",
    route: "Cascades & villages"
  },
  {
    id: 2,
    name: "Fatima Zahra",
    role: "Guide culturelle locale",
    languages: ["Français", "Arabe", "Anglais"],
    rating: 5.0,
    reviews: 64,
    price: 400,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85",
    experience: "6 ans",
    route: "Culture & gastronomie"
  },
  {
    id: 3,
    name: "Hassan El Idrissi",
    role: "Guide randonnée & nature",
    languages: ["Espagnol", "Français", "Arabe"],
    rating: 4.8,
    reviews: 52,
    price: 380,
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
    experience: "10 ans",
    route: "Montagnes & cascades"
  },
  {
    id: 4,
    name: "Samira Bennis",
    role: "Guide nature & famille",
    languages: ["Allemand", "Français", "Arabe"],
    rating: 4.9,
    reviews: 41,
    price: 420,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=85",
    experience: "5 ans",
    route: "Balades familiales"
  },
  {
    id: 5,
    name: "Omar Aït Lahcen",
    role: "Guide trekking confirmé",
    languages: ["Anglais", "Français", "Tamazight"],
    rating: 4.7,
    reviews: 38,
    price: 500,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85",
    experience: "12 ans",
    route: "Trekking & bivouac"
  },
  {
    id: 6,
    name: "Nadia Kabbaj",
    role: "Guide patrimoine berbère",
    languages: ["Français", "Anglais", "Tamazight"],
    rating: 4.9,
    reviews: 47,
    price: 390,
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85",
    experience: "7 ans",
    route: "Villages & traditions"
  }
];

let visibleGuides = [...guides];
const grid = document.getElementById("guideGrid");
const ACCOUNT_KEY = "settiFadmaGuideAccount";
const BOOKINGS_KEY = "settiFadmaBookings";

function getAccount() {
  try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY)); } catch { return null; }
}
function getBookings() {
  try { return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || []; } catch { return []; }
}
function saveAccount(account) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  updateAccountUi();
}
function updateAccountUi() {
  const account = getAccount();
  const accountBtn = document.getElementById("accountBtn");
  const loginBtn = document.querySelector("[data-open='login']");
  const signupBtn = document.querySelector("[data-open='signup']");
  if (account) {
    accountBtn.hidden = false;
    loginBtn.hidden = true;
    signupBtn.hidden = true;
  } else {
    accountBtn.hidden = true;
    loginBtn.hidden = false;
    signupBtn.hidden = false;
  }
}

function renderGuides(list) {
  grid.innerHTML = list.map(g => `
    <article class="guide-card">
      <div class="guide-photo" style="background-image:url('${g.photo}')">
        <span class="badge">Disponible</span>
        <button class="favorite" data-favorite="${g.id}" aria-label="Ajouter aux favoris">♡</button>
      </div>
      <div class="guide-body">
        <div class="guide-name-row">
          <h3>${g.name}</h3>
          <span class="rating"><strong>★</strong> ${g.rating} <span>(${g.reviews})</span></span>
        </div>
        <p class="guide-role">${g.role}</p>
        <div class="tags">${g.languages.slice(0,3).map(l => `<span class="tag">${l}</span>`).join("")}</div>
        <div class="card-footer">
          <div class="price"><small>À partir de</small><strong>${g.price} MAD / jour</strong></div>
          <button class="book-btn" data-profile="${g.id}">Voir profil</button>
        </div>
      </div>
    </article>
  `).join("");
}

renderGuides(visibleGuides);

const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");

function openModal(html) {
  modalContent.innerHTML = html;
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() {
  backdrop.hidden = true;
  document.body.style.overflow = "";
}
document.getElementById("modalClose").addEventListener("click", closeModal);
backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

grid.addEventListener("click", e => {
  const favorite = e.target.closest("[data-favorite]");
  const profile = e.target.closest("[data-profile]");
  if (favorite) {
    favorite.classList.toggle("liked");
    favorite.textContent = favorite.classList.contains("liked") ? "♥" : "♡";
  }
  if (profile) {
    const guide = guides.find(g => g.id === Number(profile.dataset.profile));
    openModal(`
      <div class="profile-head">
        <img src="${guide.photo}" alt="${guide.name}" />
        <div>
          <h2 id="modalTitle">${guide.name}</h2>
          <div class="profile-meta">★ ${guide.rating} (${guide.reviews} avis) · ${guide.role}</div>
        </div>
      </div>
      <div class="profile-details">
        <div><strong>Expérience</strong>${guide.experience} sur le terrain</div>
        <div><strong>Spécialité</strong>${guide.route}</div>
        <div><strong>Langues</strong>${guide.languages.join(", ")}</div>
        <div><strong>Tarif</strong>À partir de ${guide.price} MAD</div>
      </div>
      <form id="bookingForm">
        <label>Nom complet<input name="name" required placeholder="Votre nom" /></label>
        <label>Email ou téléphone<input name="contact" required placeholder="Pour vous recontacter" /></label>
        <label>Date souhaitée<input name="date" type="date" required /></label>
        <label>Nombre de voyageurs<select name="guests"><option>1 personne</option><option>2 personnes</option><option>3 à 5 personnes</option><option>Plus de 5 personnes</option></select></label>
        <button class="submit" type="submit">Demander un rendez-vous</button>
      </form>
    `);
    document.getElementById("bookingForm").addEventListener("submit", e => {
      e.preventDefault();
      const form = e.target;
      const booking = {
        id: Date.now(),
        guideId: guide.id,
        guideName: guide.name,
        customerName: form.elements.name.value,
        contact: form.elements.contact.value,
        date: form.elements.date.value,
        guests: form.elements.guests.value,
        status: "En attente"
      };
      const bookings = getBookings();
      bookings.unshift(booking);
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
      closeModal();
      showToast(`Demande envoyée à ${guide.name}`);
    });
  }
});

document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
  const type = button.dataset.open;
  if (type === "signup") {
    openModal(`
      <h2 id="modalTitle">Rejoindre les guides locaux</h2>
      <form id="signupForm">
        <label>Nom complet<input name="name" required placeholder="Nom et prénom" /></label>
        <label>Email ou téléphone<input name="contact" required placeholder="Coordonnées professionnelles" /></label>
        <label>Mot de passe<input name="password" type="password" minlength="6" required placeholder="6 caractères minimum" /></label>
        <label>Langues parlées<input name="languages" required placeholder="Ex. Français, Anglais, Tamazight" /></label>
        <label>Expérience<select name="experience"><option>Moins d'un an</option><option>1 à 3 ans</option><option>3 à 7 ans</option><option>Plus de 7 ans</option></select></label>
        <label>Présentation courte<textarea name="presentation" placeholder="Parlez de vos parcours et spécialités"></textarea></label>
        <button class="submit" type="submit">Créer mon compte guide</button>
      </form>
    `);
    document.getElementById("signupForm").addEventListener("submit", e => {
      e.preventDefault();
      const form = e.target;
      saveAccount({
        name: form.elements.name.value,
        contact: form.elements.contact.value,
        password: form.elements.password.value,
        languages: form.elements.languages.value,
        experience: form.elements.experience.value,
        presentation: form.elements.presentation.value
      });
      closeModal();
      showToast("Compte guide créé avec succès");
    });
  } else {
    openModal(`
      <h2 id="modalTitle">Se connecter</h2>
      <form id="loginForm">
        <label>Email ou téléphone<input name="contact" required placeholder="Votre identifiant" /></label>
        <label>Mot de passe<input name="password" type="password" required placeholder="••••••••" /></label>
        <button class="submit" type="submit">Se connecter</button>
      </form>
    `);
    document.getElementById("loginForm").addEventListener("submit", e => {
      e.preventEvent?.();
      e.preventDefault();
      const form = e.target;
      const account = getAccount();
      if (account && account.contact === form.elements.contact.value && account.password === form.elements.password.value) {
        closeModal();
        showToast("Connexion réussie");
        return;
      }
      if (!account) {
        saveAccount({
          name: "Compte guide",
          contact: form.elements.contact.value,
          password: form.elements.password.value,
          languages: "À compléter",
          experience: "À compléter",
          presentation: ""
        });
        closeModal();
        showToast("Compte guide créé");
      } else {
        showToast("Identifiant ou mot de passe incorrect");
      }
    });
  }
}));

document.getElementById("accountBtn").addEventListener("click", () => {
  const account = getAccount();
  const bookings = getBookings();
  const accepted = bookings.filter(b => b.status === "Acceptée").length;
  openModal(`
    <h2 id="modalTitle">Tableau de bord guide</h2>
    <div class="profile-meta">${account.name} · ${account.languages}</div>
    <div class="dashboard-grid">
      <div class="dashboard-stat"><strong>${bookings.length}</strong><span>Demandes reçues</span></div>
      <div class="dashboard-stat"><strong>${accepted}</strong><span>Réservations</span></div>
      <div class="dashboard-stat"><strong>${account.experience}</strong><span>Expérience</span></div>
    </div>
    <h3>Rendez-vous récents</h3>
    <div class="booking-list">
      ${bookings.length ? bookings.map(b => `
        <div class="booking-item">
          <div><strong>${b.customerName}</strong><small>${b.date} · ${b.guests}</small></div>
          <span class="status-pill">${b.status}</span>
        </div>
      `).join("") : '<div class="empty-state">Aucune demande pour le moment</div>'}
    </div>
    <button class="submit" id="logoutBtn" style="width:100%;margin-top:16px">Se déconnecter</button>
  `);
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(ACCOUNT_KEY);
    updateAccountUi();
    closeModal();
    showToast("Vous avez été déconnecté");
  });
});

document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  const language = document.getElementById("language").value;
  visibleGuides = language ? guides.filter(g => g.languages.includes(language)) : [...guides];
  renderGuides(visibleGuides);
  document.getElementById("guides").scrollIntoView();
  showToast(visibleGuides.length ? `${visibleGuides.length} guide(s) trouvé(s)` : "Aucun guide pour cette langue");
});

document.getElementById("sortBtn").addEventListener("click", () => {
  visibleGuides = [...visibleGuides].sort((a,b) => b.rating - a.rating);
  renderGuides(visibleGuides);
  showToast("Guides triés par meilleure note");
});

document.getElementById("filterBtn").addEventListener("click", () => {
  openModal(`
    <h2 id="modalTitle">Filtrer les guides</h2>
    <form id="filterForm">
      <label>Expérience minimum<select id="experienceFilter"><option value="0">Toutes expériences</option><option value="5">5 ans ou plus</option><option value="8">8 ans ou plus</option><option value="10">10 ans ou plus</option></select></label>
      <label>Budget maximum<select id="budgetFilter"><option value="1000">Tous les tarifs</option><option value="400">400 MAD</option><option value="450">450 MAD</option><option value="500">500 MAD</option></select></label>
      <button class="submit" type="submit">Appliquer les filtres</button>
    </form>
  `);
  document.getElementById("filterForm").addEventListener("submit", e => {
    e.preventDefault();
    const years = Number(document.getElementById("experienceFilter").value);
    const budget = Number(document.getElementById("budgetFilter").value);
    visibleGuides = guides.filter(g => parseInt(g.experience) >= years && g.price <= budget);
    renderGuides(visibleGuides);
    document.getElementById("filterCount").textContent = visibleGuides.length < guides.length ? "!" : "";
    closeModal();
  });
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

const dateInput = document.getElementById("date");
const today = new Date();
dateInput.min = today.toISOString().split("T")[0];

document.getElementById("languageBtn").addEventListener("click", () => {
  showToast("Bientôt disponible : AR · EN");
});

updateAccountUi();
