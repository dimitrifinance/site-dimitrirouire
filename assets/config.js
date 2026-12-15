/* ------------------------------------------------------------------
   Réglages du site Dimitri Rouire.

   forms.byResource : UN formulaire Brevo par lead magnet (clé = slug).
     Chacun inscrit dans « Abonnés Dimitri Rouire » ET dans la liste
     « LM · … » de l'outil. Adresse à copier dans Brevo > Marketing >
     Formulaires > le formulaire > Partager (https://….sibforms.com/serve/…).
     Champs attendus dans le formulaire Brevo : EMAIL, PRENOM, et les
     champs cachés RESSOURCE et SOURCE.

   files : lien d'un fichier à télécharger (Drive, Sheets « copie »…),
     pour les lead magnets qui sont des fichiers. Les outils en ligne
     (comme le simulateur vélo) n'en ont pas besoin : ils se débloquent
     directement sur la page.
------------------------------------------------------------------- */
window.DR_CONFIG = {
  forms: {
    newsletter: "",
    byResource: {
      "simulateur-velo": "https://b81792bd.sibforms.com/serve/MUIFAEyQeplMbry6eITZnuSZYekIk5Xeh0l1SDme9X3scvRAcW26t1cZAhb9TDq6z4fXqcKdvHRHSiaPpNdupCS1uhNQ9x7ySxY3q5F0mF4EZEa1Oywy-WFfv5tIa-lj5y4KIZBjY1VbgrxmHyTfqmjUwCIrjNy4CSQycnSUdj03mjI4jTjkwrlHMO8NcODpSDRTKZNfbP9UuKc-xA=="
    }
  },
  files: {},
  socials: {
    youtube: "https://www.youtube.com/@dimitrirouire",
    instagram: "https://www.instagram.com/dimitrirouire/",
    strava: "https://www.strava.com/athletes/19681428"
  },
  contactEmail: "dimitrirouirepro@gmail.com"
};
