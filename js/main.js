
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
    // 2. CARTES : VIDÉOS, SON, TILT 3D ET DÉTAILS
    // ==================================================

    const hoverSound = new Audio("hover-sound.mp3");
    hoverSound.volume = 0.3;

    document.querySelectorAll(".card-box").forEach(card => {

        const img = card.querySelector("img");
        const video = card.querySelector("video");

        let isPressed = false;
        const maxTilt = 12;

        if (img) {
            img.style.display = "block";
        }

        if (video) {

            video.style.position = "absolute";
            video.style.top = "0";
            video.style.left = "0";
            video.style.width = "100%";
            video.style.height = "100%";
            video.style.objectFit = "cover";
            video.style.pointerEvents = "none";
            video.style.opacity = "0";

            video.pause();

        }

        // Survol de la carte

        card.addEventListener("mouseenter", () => {

            if (video) {

                video.style.opacity = "1";
                video.currentTime = 0;

                const playPromise = video.play();

                if (playPromise !== undefined) {
                    playPromise.catch(() => {});
                }

            }

            hoverSound.currentTime = 0;

            const soundPromise = hoverSound.play();

            if (soundPromise !== undefined) {
                soundPromise.catch(() => {});
            }

        });

        // Fin du survol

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

        // Affichage des détails au clic

        card.addEventListener("click", () => {
            card.classList.toggle("active");
        });

        // Effet 3D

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

        // Lecture / pause

        if (playPauseBtn) {

            playPauseBtn.addEventListener("click", () => {

                if (heroVideo.paused) {

                    heroVideo.play().catch(() => {});

                } else {

                    heroVideo.pause();

                }

            });

        }

        // Réglage du volume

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

        // Déblocage du son après interaction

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

        "Robot Géant": {
            1: 500,
            2: 850
        },

        "Le Dévoreur": {
            1: 400,
            2: 680
        },

        "Renard à 9 queues": {
            1: 500,
            2: 850
        },

        "Slenderman": {
            1: 200,
            2: 340
        },

        "Halloween Jack": {
            1: 300,
            2: 510
        },

        "Santa Jack": {
            1: 300,
            2: 510
        },

        "Prince des cauchemars": {
            1: 250,
            2: 425
        },

        "Dieu de la mort": {
            1: 300,
            2: 510
        },

        "Pirate musicien": {
            1: 300,
            2: 510
        },

        "Pirate musicien Noël": {
            1: 300,
            2: 510
        },

        "Bao": {
            1: 500,
            2: 850
        },

        "Ryujin": {
            1: 500,
            2: 850
        },

        "Leprechaun": {
            1: 250,
            2: 425
        },

        "Lapin horreur": {
            1: 250,
            2: 425
        },

        "Magicien de Glace": {
            1: 250,
            2: 425
        }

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

        return prix.toLocaleString("fr-FR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + " €";

    }


    // ==================================================
    // 11. FORMULAIRE DE DEVIS
    // ==================================================

    const form = document.getElementById("devisForm");

    if (form) {

        const dureeSelectionnee = document.getElementById("dureeSelectionnee");
        const prixPersonnages = document.getElementById("prixPersonnages");
        const prixTotal = document.getElementById("prixEstimatif");
        const remiseEl = document.getElementById("prixRemise");
        const messageRemise = document.getElementById("messageRemise");


        // --------------------------------------------------
        // CALCUL DU DEVIS
        // --------------------------------------------------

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

            // Calcul des tarifs

            if (duree) {

                personnages.forEach(personnage => {

                    const tarif = tarifsPersonnages[personnage.value];

                    if (tarif && tarif[duree] !== undefined) {
                        totalPersonnages += tarif[duree];
                    }

                });

            }

            // Calcul de la remise

            const nombrePersonnages = personnages.length;
            const palier = Math.min(nombrePersonnages, 5);

            const pourcentageRemise = remisesVGM[palier] || 0;

            const remise = Math.round(
                totalPersonnages * pourcentageRemise
            ) / 100;

            const totalFinal = totalPersonnages - remise;

            // Affichage des prix

            if (dureeSelectionnee) {

                dureeSelectionnee.textContent = prestation
                    ? prestation.value
                    : "Non sélectionné";

            }

            if (prixPersonnages) {
                prixPersonnages.textContent = formatPrix(totalPersonnages);
            }

            if (remiseEl) {

                remiseEl.textContent = remise > 0
                    ? "- " + formatPrix(remise)
                    : "0 €";

            }

            if (prixTotal) {
                prixTotal.textContent = formatPrix(totalFinal);
            }

            // Message de remise dynamique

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

            // Retour des informations du devis

            return {

                duree: prestation ? prestation.value : "",

                personnages: personnages.map(personnage => personnage.value),

                nombrePersonnages: nombrePersonnages,

                totalInitial: totalPersonnages,

                pourcentageRemise: pourcentageRemise,

                remise: remise,

                total: totalFinal

            };

        }


        // --------------------------------------------------
        // ACTUALISATION AUTOMATIQUE DU CALCUL
        // --------------------------------------------------

        form.addEventListener("change", event => {

            if (
                event.target.matches(
                    'input[name="prestation"], input[name="personnage"]'
                )
            ) {

                calculerDevis();

            }

        });

        // Premier calcul au chargement

        calculerDevis();


        // --------------------------------------------------
        // ENVOI DU FORMULAIRE AVEC FORMSUBMIT
        // --------------------------------------------------

        form.addEventListener("submit", async event => {

            event.preventDefault();

            // Vérification des champs obligatoires

            if (!form.reportValidity()) return;

            const data = new FormData(form);
            const estimation = calculerDevis();

            if (!estimation.duree) {

                alert("Veuillez sélectionner une durée de prestation.");
                return;

            }

            if (estimation.personnages.length === 0) {

                alert("Veuillez sélectionner au moins un personnage.");
                return;

            }

            // Ajout des informations du devis à l'e-mail

            data.set("Prix estimatif", formatPrix(estimation.total));
            data.set("Prix initial", formatPrix(estimation.totalInitial));
            data.set("Remise VGM", estimation.pourcentageRemise + " %");
            data.set("Montant de la remise", formatPrix(estimation.remise));
            data.set("Nombre de personnages", estimation.nombrePersonnages);
            data.set(
                "Personnages sélectionnés",
                estimation.personnages.join(", ")
            );
            data.set("Durée de prestation", estimation.duree);

            // Création du récapitulatif

            const recap = {

                client: data.get("client"),
                prestation: estimation.duree,
                personnages: estimation.personnages,
                nombrePersonnages: estimation.nombrePersonnages,
                totalInitial: estimation.totalInitial,
                pourcentageRemise: estimation.pourcentageRemise,
                remise: estimation.remise,
                prixEstimatif: estimation.total,
                date: data.get("date"),
                adresse: data.get("adresse"),
                ville: data.get("ville"),
                codePostal: data.get("codePostal"),
                nom: data.get("nom"),
                email: data.get("email"),
                telephone: data.get("telephone"),
                details: data.get("details")

            };

            console.log("Demande de devis VGM :", recap);

            // Désactivation du bouton pendant l'envoi

            const bouton = form.querySelector('button[type="submit"]');

            if (bouton) {

                bouton.disabled = true;
                bouton.textContent = "Envoi en cours...";

            }

            try {

                // Utilisation de l'adresse AJAX FormSubmit

                const url = form.action.replace(
                    "https://formsubmit.co/",
                    "https://formsubmit.co/ajax/"
                );

                const response = await fetch(url, {

                    method: "POST",

                    body: data,

                    headers: {
                        "Accept": "application/json"
                    }

                });

                const result = await response.json();

                if (
                    !response.ok ||
                    (result.success !== "true" && result.success !== true)
                ) {

                    throw new Error(
                        result.message || "Erreur lors de l'envoi du formulaire."
                    );

                }

                window.location.href = "merci.html";

            } catch (error) {

                console.error("Erreur FormSubmit :", error);

                alert(
                    "Une erreur est survenue pendant l'envoi. Vérifiez votre connexion et réessayez."
                );

            } finally {

                // Réactivation du bouton

                if (bouton) {

                    bouton.disabled = false;
                    bouton.textContent = "Envoyer ma demande de devis";

                }

            }

        });

    }

});
