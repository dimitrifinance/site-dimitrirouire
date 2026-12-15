/* En-tête, pied de page et formulaires d'accès, communs à toutes les pages.
   Chaque page indique sa profondeur avec <body data-root="../"> (vide à l'accueil). */
{
  const root = document.body.dataset.root || "";
  const cfg = window.DR_CONFIG || { forms: {}, socials: {} };
  const s = cfg.socials || {};
  /* Page d'inscription (<body data-landing>) : aucun lien de sortie, juste le nom
     et les pages légales obligatoires. La seule action possible est l'inscription. */
  const landing = document.body.hasAttribute("data-landing");

  const header = document.createElement("header");
  header.className = "dr-top";
  header.innerHTML = landing ? `<div class="dr-wrap"><span class="dr-logo">Dimitri Rouire</span></div>` : `<div class="dr-wrap">
    <a class="dr-logo" href="${root || "./"}">Dimitri Rouire</a>
    <nav class="dr-nav">
      <a href="${root}simulateur-velo/">Simulateur vélo</a>
      ${s.youtube ? `<a class="hide-sm" href="${s.youtube}" target="_blank" rel="noopener">YouTube</a>` : ""}
      ${s.instagram ? `<a class="hide-sm" href="${s.instagram}" target="_blank" rel="noopener">Instagram</a>` : ""}
    </nav></div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "dr-foot";
  const social = [["YouTube", s.youtube], ["Instagram", s.instagram], ["Strava", s.strava]]
    .filter(([, u]) => u).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("");
  const nt = landing ? ' target="_blank" rel="noopener"' : "";
  footer.innerHTML = `<div class="dr-wrap">
    <span>© ${new Date().getFullYear()} Dimitri Rouire</span>
    <span class="links">${landing ? "" : social + `<a href="mailto:${cfg.contactEmail}">Contact</a>`}<a href="${root}mentions-legales/"${nt}>Mentions légales</a><a href="${root}confidentialite/"${nt}>Confidentialité</a></span>
    </div>`;
  document.body.append(footer);

  /* Provenance : ?src=video-equation-cycliste dans le lien, sinon utm_source,
     sinon le site d'où la personne arrive. Gardée pendant la visite. */
  let source = "direct";
  try {
    const q = new URLSearchParams(location.search);
    source = q.get("src") || q.get("utm_source") || sessionStorage.getItem("dr_src") ||
      (document.referrer && new URL(document.referrer).hostname !== location.hostname ? new URL(document.referrer).hostname : "direct");
    sessionStorage.setItem("dr_src", source);
  } catch {}

  /* Accès déjà débloqué : inscription faite sur cet appareil, ou lien
     ?acces=1 reçu dans l'email de livraison (pour l'ouvrir ailleurs). */
  const KEY = (r) => "dr_acces_" + r;
  const unlocked = (r) => {
    try {
      if (new URLSearchParams(location.search).has("acces")) { localStorage.setItem(KEY(r), "1"); return true; }
      return localStorage.getItem(KEY(r)) === "1";
    } catch { return false; }
  };
  const unlock = (r, next) => {
    try { localStorage.setItem(KEY(r), "1"); } catch {}
    if (next) { location.href = next + (source !== "direct" ? "?src=" + encodeURIComponent(source) : ""); return; }
    document.documentElement.classList.remove("locked");
    document.dispatchEvent(new CustomEvent("dr:unlock", { detail: r }));
  };

  /* Formulaires : <form class="dr-form" data-ressource="slug"> avec prénom + email + case. */
  for (const form of document.querySelectorAll("form.dr-form[data-ressource]")) {
    const r = form.dataset.ressource;
    /* Page d'inscription avec data-next : on montre toujours le formulaire, même si
       l'accès est mémorisé (seul ?acces=1 saute l'inscription). */
    const viaEmail = new URLSearchParams(location.search).has("acces");
    if (form.dataset.gate !== undefined && (form.dataset.next ? viaEmail : unlocked(r))) { unlock(r, form.dataset.next); continue; }
    const msg = document.createElement("p");
    msg.className = "dr-msg";
    msg.setAttribute("role", "status");
    form.after(msg);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = form.querySelector("input[type=email]").value.trim();
      const prenom = (form.querySelector("input[name=prenom]") || {}).value?.trim() || "";
      const consent = form.querySelector(".dr-consent input");
      msg.className = "dr-msg";
      if (!prenom) { msg.textContent = "Ton prénom, pour que je sache à qui j'écris."; msg.classList.add("err"); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "Vérifie ton adresse email."; msg.classList.add("err"); return; }
      if (consent && !consent.checked) { msg.textContent = "Coche la case pour recevoir l'accès et mes emails."; msg.classList.add("err"); return; }
      const url = ((cfg.forms || {}).byResource || {})[r] || (cfg.forms || {}).newsletter;
      if (!url) { msg.textContent = "L'inscription ouvre très bientôt, reviens dans quelques heures."; msg.classList.add("err"); return; }
      const data = new FormData();
      data.append("EMAIL", email);
      data.append("PRENOM", prenom);
      data.append("RESSOURCE", r);
      data.append("SOURCE", source);
      data.append("email_address_check", "");
      data.append("locale", "fr");
      data.append("html_type", "simple");
      const btn = form.querySelector("button");
      btn.disabled = true;
      try {
        await fetch(url, { method: "POST", body: data, mode: "no-cors" });
        form.reset();
        const file = (cfg.files || {})[r];
        if (file) {
          form.hidden = true;
          msg.innerHTML = `C'est bon, ton fichier est prêt.<br><a class="dr-btn" style="margin-top:14px" href="${encodeURI(file)}" target="_blank" rel="noopener">Télécharger</a>`;
          msg.classList.add("ok");
        } else {
          unlock(r, form.dataset.next);
        }
      } catch {
        msg.textContent = "Petit souci réseau, réessaie dans un instant.";
        msg.classList.add("err");
      } finally { btn.disabled = false; }
    });
  }
}
