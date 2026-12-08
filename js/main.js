
document.addEventListener("DOMContentLoaded", () => {

    // ==================================================
    // 1. MENU BURGER MOBILE
    // ==================================================

    const burger = document.querySelector(".burger");
    const nav = document.getElementById("menu");

    if (burger && nav) {
        burger.addEventListener("click", () => {
            nav.classList.toggle("open");
        });

        nav.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener("click", event => {
                const href = link.getAttribute("href");
                nav.classList.remove("open");

                if (!href || href === "#") return;

                const target = document.querySelector(href);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            });
        });
    }


    // ==================================================
    // 2. CARTES : VIDÉOS, SON ET EFFET 3D
    // ==================================================

    const hoverSound = new Audio("hover-sound.mp3");
    hoverSound.volume = 0.3;

    document.querySelectorAll(".card-box").forEach(card => {

        const video = card.querySelector("video");
        let isPressed = false;
        const maxTilt = 12;

        if (video) {
            Object.assign(video.style, {
                position: "absolute",
                top: "0",
                left: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                pointerEvents: "none",
                opacity: "0"
            });

            video.pause();
        }

        card.addEventListener("mouseenter", () => {

            if (video) {
                video.style.opacity = "1";
                video.currentTime = 0;
                video.play().catch(() => {});
            }

            hoverSound.currentTime = 0;
            hoverSound.play().catch(() => {});
        });

        card.addEventListener("mouseleave", () => {

            if (video) {
                video.pause();
                video.style.opacity = "0";
            }

            isPressed = false;

            card.style.transform =
                "translateY(0) rotateX(0) rotateY(0) scale(1)";

            card.style.removeProperty("--x");
            card.style.removeProperty("--y");
        });

        card.addEventListener("click", () => {
            card.classList.toggle("active");
        });

        const updateTransform = (x = null, y = null) => {

            const rect = card.getBoundingClientRect();

            if (x === null) x = rect.width / 2;
            if (y === null) y = rect.height / 2;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            if (!centerX || !centerY) return;

            const rotateX = ((y - centerY) / centerY) * maxTilt;
            const rotateY = ((x - centerX) / centerX) * maxTilt;

            const translateY = isPressed ? -2 : -6;
            const scale = isPressed ? 0.95 : 1;

            card.style.setProperty("--x", `${x}px`);
            card.style.setProperty("--y", `${y}px`);

            card.style.transform = `
                translateY(${translateY}px)
                scale(${scale})
                rotateX(${-rotateX}deg)
                rotateY(${rotateY}deg)
            `;
        };

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            updateTransform(
                event.clientX - rect.left,
                event.clientY - rect.top
            );
        });

        card.addEventListener("mousedown", event => {

            isPressed = true;

            const rect = card.getBoundingClientRect();

            updateTransform(
                event.clientX - rect.left,
                event.clientY - rect.top
            );
        });

        card.addEventListener("mouseup", event => {

            isPressed = false;

            const rect = card.getBoundingClientRect();

            updateTransform(
                event.clientX - rect.left,
                event.clientY - rect.top
            );
        });
    });


    // ==================================================
    // 3. ANIMATIONS AU DÉFILEMENT
    // ==================================================

    const reveals = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.15
        });

        reveals.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        reveals.forEach(element => {
            element.classList.add("visible");
        });
    }


    // ==================================================
    // 4. COMPTEUR DE VISITEURS
    // ==================================================

    const counterEl = document.getElementById("visitor-number");

    if (counterEl) {

        try {

            let count = localStorage.getItem("vgm_visits");

            if (
                count === null ||
                !Number.isSafeInteger(Number(count)) ||
                Number(count) < 0
            ) {
                count = Math.floor(900 + Math.random() * 400);

            } else {

                count = Number(count);
            }

            count += 1;

            localStorage.setItem("vgm_visits", count);

            counterEl.textContent = count.toLocaleString("fr-FR");

        } catch (error) {

            console.warn("Compteur indisponible :", error);

            counterEl.textContent = "1000";
        }
    }


    // ==================================================
    // 5. VIDÉO HERO
    // ==================================================

    const heroVideo = document.getElementById("heroVideo");
    const playPauseBtn = document.getElementById("playPauseBtn");
    const volumeSlider = document.getElementById("volumeRange");

    if (heroVideo) {

        const updateBtn = () => {

            if (!playPauseBtn) return;

            playPauseBtn.textContent =
                heroVideo.paused ? "▶️" : "⏸️";
        };

        updateBtn();

        heroVideo.addEventListener("play", updateBtn);
        heroVideo.addEventListener("pause", updateBtn);
        heroVideo.addEventListener("ended", updateBtn);

        if (playPauseBtn) {

            playPauseBtn.addEventListener("click", () => {

                if (heroVideo.paused) {
                    heroVideo.play().catch(() => {});

                } else {

                    heroVideo.pause();
                }
            });
        }

        if (volumeSlider) {

            heroVideo.volume = Math.min(
                1,
                Math.max(0, Number(volumeSlider.value))
            );

            volumeSlider.addEventListener("input", () => {

                heroVideo.volume = Math.min(
                    1,
                    Math.max(0, Number(volumeSlider.value))
                );
            });
        }

        const unlockSound = () => {

            heroVideo.muted = false;

            document.removeEventListener("click", unlockSound);
            document.removeEventListener("touchstart", unlockSound);
        };

        document.addEventListener("click", unlockSound);
        document.addEventListener("touchstart", unlockSound);
    }


    // ==================================================
    // 6. BOUTONS DE CONTACT MOBILE
    // ==================================================

    const contactToggle = document.querySelector(".contact-toggle");
    const contactMaster = document.querySelector(".contact-master");

    if (contactToggle && contactMaster) {

        contactToggle.addEventListener("click", event => {

            event.stopPropagation();

            contactMaster.classList.toggle("open");
        });

        document.addEventListener("click", event => {

            if (!contactMaster.contains(event.target)) {
                contactMaster.classList.remove("open");
            }
        });
    }


    // ==================================================
    // 7. OBSERVATEUR DU FOOTER
    // ==================================================

    const footer = document.querySelector("footer");

    if (footer && "IntersectionObserver" in window) {

        const footerObserver = new IntersectionObserver(([entry]) => {

            document.body.classList.toggle(
                "footer-visible",
                entry.isIntersecting
            );

        }, {
            threshold: 0.15
        });

        footerObserver.observe(footer);
    }


    // ==================================================
    // 8. TARIFS DES PERSONNAGES VGM
    // ==================================================

    const tarifsPersonnages = {

        "Robot Géant": { 1: 500, 2: 850 },
        "Le Dévoreur": { 1: 400, 2: 680 },
        "Renard à 9 queues": { 1: 500, 2: 850 },
        "Slenderman": { 1: 200, 2: 340 },
        "Halloween Jack": { 1: 300, 2: 510 },
        "Santa Jack": { 1: 300, 2: 510 },
        "Prince des cauchemars": { 1: 250, 2: 425 },
        "Dieu de la mort": { 1: 300, 2: 510 },
        "Pirate musicien": { 1: 300, 2: 510 },
        "Pirate musicien Noël": { 1: 300, 2: 510 },
        "Bao": { 1: 500, 2: 850 },
        "Ryujin": { 1: 500, 2: 850 },
        "Leprechaun": { 1: 250, 2: 425 },
        "Lapin horreur": { 1: 250, 2: 425 },
        "Magicien de Glace": { 1: 250, 2: 425 }
    };


    // ==================================================
    // 9. REMISES PROGRESSIVES VGM
    // ==================================================

    const remisesVGM = {
        1: 0,
        2: 10,
        3: 15,
        4: 20,
        5: 25
    };


    // ==================================================
    // 10. FORMATAGE DES PRIX
    // ==================================================

    function formatPrix(prix) {

        return Number(prix).toLocaleString("fr-FR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + " €";
    }

    // Format spécial réservé aux deux montants du PDF

    function formatPrixPDF(prix) {
    return Number(prix).toFixed(2).replace(".", ",") + " €";
}


    // ==================================================
    // 11. FORMULAIRE DE DEVIS VGM COSPLAY
    // ==================================================

    const form = document.getElementById("devisForm");

    if (form) {

        const dureeSelectionnee =
            document.getElementById("dureeSelectionnee");

        const prixPersonnages =
            document.getElementById("prixPersonnages");

        const prixTotal =
            document.getElementById("prixEstimatif");

        const remiseEl =
            document.getElementById("prixRemise");

        const messageRemise =
            document.getElementById("messageRemise");

        const resultatDevis =
            document.getElementById("resultatDevis");

        const boutonGeneration =
            document.getElementById("genererDevis");

        const boutonEnvoi =
            document.getElementById("envoyerPDF");

        const boutonPDF =
            document.getElementById("telechargerPDF");

        const statutEnvoi =
            document.getElementById("statutEnvoi");


        // IDENTIFIANTS EMAILJS

        const EMAILJS_SERVICE_ID = "devis_formulaire";
        const EMAILJS_TEMPLATE_ID = "template_ycb7glg";
        const EMAILJS_PUBLIC_KEY = "TL5kaR4ZUZCvBYdFW";
        const EMAILJS_DESTINATAIRE = "vgm_cosplay@outlook.fr";
        const EMAILJS_CONFIRMATION_TEMPLATE_ID = "template_s0t7hj2";


        let dernieresInfosDevis = null;
        let devisPretAEnvoyer = false;


        // ==================================================
        // AFFICHAGE DES MESSAGES
        // ==================================================

        function afficherStatut(message, succes = false) {

            if (!statutEnvoi) return;

            statutEnvoi.textContent = message;

            statutEnvoi.classList.toggle(
                "envoi-reussi",
                succes
            );

            statutEnvoi.classList.toggle(
                "envoi-erreur",
                Boolean(message) && !succes
            );

            statutEnvoi.setAttribute("role", "status");
            statutEnvoi.setAttribute("aria-live", "polite");
        }


        function invaliderDevis() {

            devisPretAEnvoyer = false;
            dernieresInfosDevis = null;

            if (resultatDevis) {
                resultatDevis.hidden = true;
            }

            afficherStatut(
                "Vos informations ont changé. Validez à nouveau le formulaire avant l'envoi."
            );
        }


        // ==================================================
        // CALCUL DES TARIFS ET DES REMISES
        // ==================================================

        function calculerDevis() {

            const prestation = form.querySelector(
                'input[name="prestation"]:checked'
            );

            const personnages = Array.from(
                form.querySelectorAll(
                    'input[name="personnage"]:checked'
                )
            );

            const duree = prestation
                ? (prestation.value === "2 jours" ? 2 : 1)
                : null;

            let totalPersonnages = 0;

            if (duree) {

                personnages.forEach(personnage => {

                    const tarif = tarifsPersonnages[personnage.value];

                    if (tarif && tarif[duree] !== undefined) {
                        totalPersonnages += tarif[duree];
                    }
                });
            }

            const nombrePersonnages = personnages.length;

            const palier = Math.min(nombrePersonnages, 5);

            const pourcentageRemise = remisesVGM[palier] || 0;

            const remise = Math.round(
                totalPersonnages * pourcentageRemise
            ) / 100;

            const totalFinal = totalPersonnages - remise;


            if (dureeSelectionnee) {

                dureeSelectionnee.textContent =
                    prestation ? prestation.value : "Non sélectionné";
            }

            if (prixPersonnages) {

                prixPersonnages.textContent =
                    formatPrix(totalPersonnages);
            }

            if (remiseEl) {

                remiseEl.textContent = remise > 0
                    ? "- " + formatPrix(remise)
                    : "0 €";
            }

            if (prixTotal) {

                prixTotal.textContent =
                    formatPrix(totalFinal);
            }


            if (messageRemise) {

                if (nombrePersonnages === 0) {

                    messageRemise.textContent =
                        "Ajoutez des personnages pour découvrir vos remises VGM !";

                } else if (nombrePersonnages === 1) {

                    messageRemise.textContent =
                        "Ajoutez encore 1 personnage pour obtenir 10 % de remise !";

                } else if (nombrePersonnages < 5) {

                    const prochaineRemise =
                        remisesVGM[nombrePersonnages + 1];

                    messageRemise.textContent =
                        `Félicitations ! Vous bénéficiez de ${pourcentageRemise} % de remise VGM. Ajoutez encore 1 personnage pour passer à ${prochaineRemise} % !`;

                } else {

                    messageRemise.textContent =
                        "Félicitations ! Vous bénéficiez de la remise maximale VGM de 25 % !";
                }
            }


            return {

                duree: prestation ? prestation.value : "",

                personnages: personnages.map(
                    personnage => personnage.value
                ),

                nombrePersonnages,

                totalInitial: totalPersonnages,

                pourcentageRemise,

                remise,

                total: totalFinal
            };
        }


        // ==================================================
        // RÉCUPÉRATION DES INFORMATIONS CLIENT
        // ==================================================

        function valeurChamp(id) {

            const element = document.getElementById(id);

            return element && typeof element.value === "string"
                ? element.value.trim()
                : "";
        }


        function recupererInformations(estimation) {

            return {

                client: form.querySelector(
                    'input[name="client"]:checked'
                )?.value || "",

                nom: valeurChamp("nom"),

                email: valeurChamp("email"),

                telephone: valeurChamp("telephone"),

                date: valeurChamp("date"),

                adresse: valeurChamp("adresse"),

                ville: valeurChamp("ville"),

                codePostal: valeurChamp("codePostal"),

                details: valeurChamp("details"),

                duree: estimation.duree,

                personnages: estimation.personnages,

                nombrePersonnages: estimation.nombrePersonnages,

                totalInitial: estimation.totalInitial,

                pourcentageRemise: estimation.pourcentageRemise,

                remise: estimation.remise,

                total: estimation.total
            };
        }


        // ==================================================
        // FORMATAGE DE LA DATE
        // ==================================================

        function formaterDate(date) {

            if (!date) return "Non renseignée";

            const morceaux = date.split("-");

            if (morceaux.length !== 3) return date;

            return `${morceaux[2]}/${morceaux[1]}/${morceaux[0]}`;
        }


        // ==================================================
        // 11 BIS. GÉNÉRATION PDF VGM COSPLAY
        // ==================================================

        if (boutonPDF) {

            boutonPDF.addEventListener("click", () => {

                if (!devisPretAEnvoyer || !dernieresInfosDevis) {

                    afficherStatut(
                        "Veuillez d'abord préparer votre devis."
                    );

                    return;
                }


                // Vérification de jsPDF

                if (!window.jspdf || !window.jspdf.jsPDF) {

                    afficherStatut(
                        "Le moteur PDF est indisponible. Vérifiez le chargement de jsPDF."
                    );

                    return;
                }


                const infos = dernieresInfosDevis;

                const { jsPDF } = window.jspdf;

                const pdf = new jsPDF({
                    orientation: "portrait",
                    unit: "mm",
                    format: "a4"
                });


                // DIMENSIONS A4

                const marge = 15;
                const largeur = 180;

                let y = 15;

                const hauteurPage = 297;
                const limiteContenu = 278;


                // ==================================================
                // FONCTION TEXTE COMPACTE
                // ==================================================

                function ajouterTexte(texte, taille = 9, gras = false) {

                    pdf.setFont(
                        "helvetica",
                        gras ? "bold" : "normal"
                    );

                    pdf.setFontSize(taille);

                    const lignes = pdf.splitTextToSize(
                        String(texte || ""),
                        largeur
                    );

                    const hauteurLigne = taille * 0.42;

                    pdf.text(lignes, marge, y);

                    y += lignes.length * hauteurLigne + 1.5;
                }


                // ==================================================
                // TITRES DE SECTIONS
                // ==================================================

                function ajouterTitre(texte) {

                    y += 2;

                    pdf.setFont("helvetica", "bold");
                    pdf.setFontSize(11);

                    pdf.text(texte, marge, y);

                    y += 6;

                    pdf.setDrawColor(180, 180, 180);

                    pdf.line(
                        marge,
                        y - 2,
                        marge + largeur,
                        y - 2
                    );
                }


                // ==================================================
                // EN-TÊTE
                // ==================================================

                pdf.setFont("helvetica", "bold");
                pdf.setFontSize(22);

                pdf.text("VGM COSPLAY", marge, y);

                y += 8;

                pdf.setFontSize(12);

                pdf.text("ESTIMATION DE DEVIS", marge, y);

                y += 5;

                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(8);

                pdf.text(
                    "Document généré automatiquement par VGM Cosplay",
                    marge,
                    y
                );

                y += 7;


                // ==================================================
                // 1. INFORMATIONS CLIENT
                // ==================================================

                ajouterTitre("1. INFORMATIONS CLIENT");

                ajouterTexte("Type : " + (infos.client || "Non renseigné"));
                ajouterTexte("Nom : " + (infos.nom || "Non renseigné"));
                ajouterTexte("E-mail : " + (infos.email || "Non renseigné"));
                ajouterTexte("Téléphone : " + (infos.telephone || "Non renseigné"));


                // ==================================================
                // 2. ÉVÉNEMENT
                // ==================================================

                ajouterTitre("2. ÉVÉNEMENT");

                ajouterTexte("Date : " + formaterDate(infos.date));

                ajouterTexte(
                    "Adresse : " + (infos.adresse || "Non renseignée")
                );

                ajouterTexte(
                    "Ville : " +
                    [infos.codePostal, infos.ville]
                        .filter(Boolean)
                        .join(" ")
                );


                // Informations complémentaires

                if (infos.details) {

                    ajouterTexte(
                        "Informations complémentaires :",
                        9,
                        true
                    );

                    // Limitation pour préserver la mise en page A4.
                    // Le texte complet reste disponible dans le formulaire.

                    const detailsPDF = infos.details.length > 450
                        ? infos.details.substring(0, 450) + "..."
                        : infos.details;

                    ajouterTexte(detailsPDF, 8);
                }


                // ==================================================
                // 3. PRESTATION
                // ==================================================

                ajouterTitre("3. PRESTATION");

                ajouterTexte("Durée : " + infos.duree);

                ajouterTexte(
                    "Personnages sélectionnés : " +
                    infos.personnages.join(", ")
                );

                ajouterTexte(
                    "Nombre de personnages : " +
                    infos.nombrePersonnages
                );


                // ==================================================
                // 4. DÉTAIL DE L'ESTIMATION
                // ==================================================

                ajouterTitre("4. DÉTAIL DE L'ESTIMATION");

                ajouterTexte(
                    "Total des personnages : " +
                    formatPrixPDF(infos.totalInitial),
                    9,
                    true
                );

                ajouterTexte(
                    "Remise VGM : " +
                    infos.pourcentageRemise + " %"
                );

                ajouterTexte(
                    "Montant de la remise : -" +
                    formatPrix(infos.remise)
                );


                // ==================================================
                // TOTAL FINAL
                // ==================================================

                y += 3;

                pdf.setDrawColor(40, 40, 40);

                pdf.line(
                    marge,
                    y,
                    marge + largeur,
                    y
                );

                y += 9;

                pdf.setFont("helvetica", "bold");
                pdf.setFontSize(14);

                pdf.text(
                    "TOTAL ESTIMATIF :",
                    marge,
                    y
                );

                pdf.text(
                    formatPrixPDF(infos.total),
                    marge + largeur,
                    y,
                    { align: "right" }
                );

                y += 9;


                // ==================================================
                // MENTION IMPORTANTE
                // ==================================================

                ajouterTexte(
                    "IMPORTANT : Cette estimation est fournie à titre indicatif. Elle ne constitue pas un devis définitif. Le montant final sera confirmé par VGM Cosplay après étude de votre demande.",
                    8
                );


                // ==================================================
                // REMERCIEMENT
                // ==================================================

                y += 2;

                ajouterTexte(
                    "Merci pour votre confiance !",
                    10,
                    true
                );


                // ==================================================
                // SÉCURITÉ : CONTENU DANS LA PAGE
                // ==================================================

                // Aucun pdf.addPage() n'est utilisé :
                // le document reste sur une seule page.
                // Si le contenu dépasse la zone prévue, un avertissement
                // est affiché dans la console pour faciliter l'ajustement.

                if (y > limiteContenu) {

                    console.warn(
                        "Attention : le contenu du devis approche ou dépasse la zone disponible sur la page A4.",
                        { positionY: y, limite: limiteContenu }
                    );
                }


                // ==================================================
                // PIED DE PAGE
                // ==================================================

                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(8);

                pdf.text(
                    "VGM Cosplay - © 2026",
                    105,
                    hauteurPage - 10,
                    { align: "center" }
                );

                pdf.text(
                    "Page 1 / 1",
                    195,
                    hauteurPage - 10,
                    { align: "right" }
                );


                // ==================================================
                // NOM DU FICHIER
                // ==================================================

                const nomFichier = (infos.nom || "Client")
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/[^a-zA-Z0-9_-]/g, "_");


                // ==================================================
                // TÉLÉCHARGEMENT
                // ==================================================

                pdf.save(
                    "Devis_VGM_Cosplay_" + nomFichier + ".pdf"
                );

                afficherStatut(
                    "Votre PDF a été généré et téléchargé avec succès !",
                    true
                );

            });
        }


        // ==================================================
        // INVALIDATION SI LE CLIENT MODIFIE SES INFORMATIONS
        // ==================================================

        form.addEventListener("input", event => {

            if (event.target.matches("input, textarea, select")) {
                invaliderDevis();
            }
        });


        form.addEventListener("change", event => {

            if (
                event.target.matches(
                    'input[name="prestation"], input[name="personnage"]'
                )
            ) {
                calculerDevis();
            }

            invaliderDevis();
        });


        // Calcul initial

        calculerDevis();


        // ==================================================
        // VALIDATION ET PRÉPARATION DU DEVIS
        // ==================================================

        form.addEventListener("submit", event => {

            event.preventDefault();

            if (!form.reportValidity()) return;

            const estimation = calculerDevis();


            if (!estimation.duree) {

                alert(
                    "Veuillez sélectionner une durée de prestation."
                );

                return;
            }

            if (estimation.personnages.length === 0) {

                alert(
                    "Veuillez sélectionner au moins un personnage."
                );

                return;
            }


            const infos = recupererInformations(estimation);


            if (!infos.nom || !infos.email) {

                alert(
                    "Veuillez renseigner votre nom et votre adresse e-mail."
                );

                return;
            }


            dernieresInfosDevis = infos;
            devisPretAEnvoyer = true;


            if (resultatDevis) {

                resultatDevis.hidden = false;

                resultatDevis.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }


            afficherStatut(
                "Votre estimation est prête. Vérifiez les informations puis cliquez sur Envoyer à VGM Cosplay.",
                true
            );
        });


        // ==================================================
        // BOUTON DE VALIDATION
        // ==================================================

        if (
            boutonGeneration &&
            boutonGeneration.type === "button"
        ) {

            boutonGeneration.addEventListener("click", () => {

                if (typeof form.requestSubmit === "function") {

                    form.requestSubmit();

                } else {

                    form.dispatchEvent(new Event("submit", {
                        bubbles: true,
                        cancelable: true
                    }));
                }
            });
        }


        // ==================================================
        // 12. ENVOI DU DEVIS ET CONFIRMATION CLIENT
        // ==================================================

        if (boutonEnvoi) {

            boutonEnvoi.addEventListener("click", async () => {

                if (!devisPretAEnvoyer || !dernieresInfosDevis) {

                    afficherStatut(
                        "Veuillez d'abord valider le formulaire."
                    );

                    return;
                }


                if (
                    !window.emailjs ||
                    typeof window.emailjs.send !== "function"
                ) {

                    afficherStatut("EmailJS n'est pas chargé.");

                    return;
                }


                const infos = dernieresInfosDevis;

                const texteBoutonInitial = boutonEnvoi.textContent;

                boutonEnvoi.disabled = true;

                boutonEnvoi.textContent = "Envoi en cours...";

                afficherStatut("Envoi de votre demande en cours...");


                const parametresEmail = {

                    to_email: EMAILJS_DESTINATAIRE,

                    name: infos.nom,

                    email: infos.email,

                    reply_to: infos.email,

                    telephone: infos.telephone,

                    client: infos.client,

                    date: formaterDate(infos.date),

                    adresse: infos.adresse,

                    ville: infos.ville,

                    code_postal: infos.codePostal,

                    duree: infos.duree,

                    personnages: infos.personnages.join(", "),

                    nombre_personnages:
                        String(infos.nombrePersonnages),

                    prix_initial:
                        formatPrix(infos.totalInitial),

                    remise:
                        infos.pourcentageRemise + " %",

                    montant_remise:
                        formatPrix(infos.remise),

                    prix_total:
                        formatPrix(infos.total),

                    details:
                        infos.details ||
                        "Aucune information complémentaire."
                };


                try {

                    // 1. ENVOI DU DEVIS À VGM COSPLAY

                    await window.emailjs.send(
                        EMAILJS_SERVICE_ID,
                        EMAILJS_TEMPLATE_ID,
                        parametresEmail,
                        {
                            publicKey: EMAILJS_PUBLIC_KEY
                        }
                    );

                    console.log(
                        "Demande envoyée à VGM Cosplay."
                    );


                    // 2. CONFIRMATION AUTOMATIQUE AU CLIENT

                    try {

                        await window.emailjs.send(
                            EMAILJS_SERVICE_ID,
                            EMAILJS_CONFIRMATION_TEMPLATE_ID,
                            parametresEmail,
                            {
                                publicKey: EMAILJS_PUBLIC_KEY
                            }
                        );

                        console.log(
                            "Confirmation envoyée au client."
                        );

                        afficherStatut(
                            "Votre demande a bien été envoyée à VGM Cosplay. Un e-mail de confirmation vient également de vous être envoyé.",
                            true
                        );

                    } catch (confirmationError) {

                        console.error(
                            "Erreur confirmation client :",
                            confirmationError
                        );

                        afficherStatut(
                            "Votre demande a bien été reçue par VGM Cosplay, mais l'e-mail de confirmation au client n'a pas pu être envoyé."
                        );
                    }


                    boutonEnvoi.textContent = "Demande envoyée";

// Redirection vers la page Merci après envoi réussi
window.location.href = "merci.html";


                } catch (error) {

                    console.error("Erreur EmailJS :", error);

                    afficherStatut(
                        "L'envoi à VGM Cosplay a échoué. Vérifiez EmailJS et réessayez."
                    );

                    boutonEnvoi.textContent =
                        texteBoutonInitial || "Réessayer l'envoi";


                } finally {

                    boutonEnvoi.disabled = false;
                }

            });
        }

    }

});
