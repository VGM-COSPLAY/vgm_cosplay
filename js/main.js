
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
                form.querySelectorAll('input[name="personnage"]:checked')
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

                personnages: personnages.map(personnage => personnage.value),

                nombrePersonnages,

                totalInitial: totalPersonnages,

                pourcentageRemise,

                remise,

                total: totalFinal

            };

        }


        // --------------------------------------------------
        // ACTUALISATION AUTOMATIQUE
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

        calculerDevis();


        // --------------------------------------------------
        // ENVOI DU FORMULAIRE FORMSUBMIT
        // --------------------------------------------------

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (!form.reportValidity()) return;

            const estimation = calculerDevis();

            if (!estimation.duree) {
                alert("Veuillez sélectionner une durée de prestation.");
                return;
            }

            if (estimation.personnages.length === 0) {
                alert("Veuillez sélectionner au moins un personnage.");
                return;
            }

            const bouton = form.querySelector('button[type="submit"]');

            if (bouton && bouton.disabled) return;

            const texteBoutonInitial = bouton
                ? bouton.textContent
                : "";

            if (bouton) {
                bouton.disabled = true;
                bouton.textContent = "Envoi en cours...";
            }

            try {

                // Construction des données du formulaire
                const formData = new FormData(form);
                const data = {};

                for (const [key, value] of formData.entries()) {

                    if (data[key] !== undefined) {

                        if (!Array.isArray(data[key])) {
                            data[key] = [data[key]];
                        }

                        data[key].push(value);

                    } else {

                        data[key] = value;

                    }

                }

                // Configuration FormSubmit
                data["_subject"] =
                    "Nouvelle demande de devis - VGM Cosplay";

                data["_captcha"] = "true";
                data["_template"] = "table";

                // Informations tarifaires
                data["Prix estimatif"] = formatPrix(estimation.total);
                data["Prix initial"] = formatPrix(estimation.totalInitial);
                data["Remise VGM"] =
                    estimation.pourcentageRemise + " %";

                data["Montant de la remise"] =
                    formatPrix(estimation.remise);

                data["Nombre de personnages"] =
                    estimation.nombrePersonnages;

                data["Personnages sélectionnés"] =
                    estimation.personnages.join(", ");

                data["Durée de prestation"] = estimation.duree;

                console.log("Données envoyées :", data);

                // Envoi AJAX
                const response = await fetch(
                    "https://formsubmit.co/ajax/vgm_cosplay@outlook.fr",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                        body: JSON.stringify(data)
                    }
                );

                // Lecture sécurisée de la réponse
                const responseText = await response.text();

                console.log("Statut HTTP :", response.status);
                console.log("Réponse brute FormSubmit :", responseText);

                let result;

                try {
                    result = JSON.parse(responseText);
                } catch {
                    throw new Error(
                        "Réponse serveur invalide : " + responseText
                    );
                }

                console.log("Réponse FormSubmit :", result);

                if (!response.ok || String(result.success) !== "true") {
                    throw new Error(
                        result.message || "Erreur lors de l'envoi FormSubmit."
                    );
                }

                // Redirection après confirmation
                window.location.href =
                    "https://www.vgmcosplay.com/merci.html";

            } catch (error) {

                console.error("Erreur FormSubmit :", error);

                alert(
                    "Erreur lors de l'envoi du devis :\n" +
                    error.message +
                    "\n\nVeuillez réessayer ou nous contacter directement."
                );

            } finally {

                if (bouton) {
                    bouton.disabled = false;
                    bouton.textContent = texteBoutonInitial;
                }

            }

        });

    }

});
