
let scor = 0;
let indexIntrebare = 0;
let raspunsDat = false;
let raspunsuriCorecte = 0;

// Bara de progres din stânga
const baraProgres = document.getElementById("progres-total");
const textProgres = document.getElementById("procent-total");

// Bara de progres din provocarea zilei
const baraProgresQuiz = document.getElementById("progres");
const textProgresQuiz = document.getElementById("procent");

const butonStart = document.getElementById("start");
const zonaScor = document.getElementById("scor");
const zonaIntrebare = document.getElementById("intrebare");
const zonaRaspunsuri = document.getElementById("raspunsuri");
const zonaMesaj = document.getElementById("mesaj");

const intrebari = [
    {
        text: "Ce număr urmează în șirul: 2, 4, 6, 8, ...?",
        variante: ["9", "10", "12"],
        corect: 1
    },
    {
        text: "Ce număr urmează: 5, 10, 15, 20, ...?",
        variante: ["25", "22", "30"],
        corect: 0
    },
    {
        text: "Dacă 2 pisici au câte 4 picioare, câte picioare au în total?",
        variante: ["4", "6", "8"],
        corect: 2
    },
    {
        text: "Ce simbol urmează: ▲ ● ▲ ● ▲ ...?",
        variante: ["▲", "●", "■"],
        corect: 1
    },
    {
        text: "Maria este mai înaltă decât Ana, iar Ana este mai înaltă decât Ioana. Cine este cea mai înaltă?",
        variante: ["Ana", "Ioana", "Maria"],
        corect: 2
    }
];

butonStart.addEventListener("click", function () {
    butonStart.style.display = "none";
    actualizeazaProgres();
    afiseazaIntrebare();
});

function afiseazaIntrebare() {
    raspunsDat = false;
    zonaIntrebare.textContent =
        "Întrebarea " + (indexIntrebare + 1) + " din " +
        intrebari.length + ": " + intrebari[indexIntrebare].text;

    zonaRaspunsuri.innerHTML = "";
    zonaMesaj.textContent = "";

    intrebari[indexIntrebare].variante.forEach(function (varianta, i) {
        const buton = document.createElement("button");
        buton.textContent = varianta;
        buton.style.margin = "6px";
        buton.style.padding = "10px 18px";
        buton.style.borderRadius = "8px";
        buton.style.border = "2px solid #E85D9E";
        buton.style.cursor = "pointer";

        buton.addEventListener("click", function () {
            verifica(i);
        });

        zonaRaspunsuri.appendChild(buton);
    });
}
function actualizeazaProgres() {
    const procent = (raspunsuriCorecte / intrebari.length) * 100;

    // Actualizăm progresul din stânga
    baraProgres.style.width = procent + "%";
    textProgres.textContent = procent + "%";

    // Actualizăm progresul din quiz
    baraProgresQuiz.style.width = procent + "%";
    textProgresQuiz.textContent = procent + "%";
}
function verifica(alegere) {
    if (raspunsDat) {
        return;
    }

    raspunsDat = true;

    const intrebareCurenta = intrebari[indexIntrebare];

    if (alegere === intrebareCurenta.corect) {
    scor += 10;
    raspunsuriCorecte++;
    zonaMesaj.textContent = "Corect! Ai câștigat 10 puncte! ⭐";
    actualizeazaProgres();
} else {
        zonaMesaj.textContent =
            "Nu chiar! Răspunsul corect era: " +
            intrebareCurenta.variante[intrebareCurenta.corect];
    }

    zonaScor.textContent = "⭐ Scor: " + scor;

    zonaRaspunsuri.querySelectorAll("button").forEach(function (buton) {
        buton.disabled = true;
    });

    const butonUrmator = document.createElement("button");
    butonUrmator.textContent =
        indexIntrebare === intrebari.length - 1
            ? "Vezi rezultatul final"
            : "Următoarea întrebare →";

    butonUrmator.style.marginTop = "15px";
    butonUrmator.style.padding = "12px 18px";
    butonUrmator.style.border = "none";
    butonUrmator.style.borderRadius = "10px";
    butonUrmator.style.backgroundColor = "#159A9C";
    butonUrmator.style.color = "white";
    butonUrmator.style.cursor = "pointer";

    butonUrmator.addEventListener("click", function () {
        indexIntrebare++;

        if (indexIntrebare < intrebari.length) {
            afiseazaIntrebare();
        } else {
            afiseazaRezultatFinal();
        }

        butonUrmator.remove();
    });

    zonaRaspunsuri.appendChild(butonUrmator);
}

function afiseazaRezultatFinal() {
    zonaIntrebare.textContent = "🎉 Ai terminat toate întrebările!";
    zonaRaspunsuri.innerHTML = "";
    zonaMesaj.textContent =
        "Scorul tău final este " + scor + " din " +
        (intrebari.length * 10) + " puncte. Bravo, detectivule!";
}

// ===== NAVIGARE AVENTURĂ =====

const butonAventura = document.getElementById("buton-aventura");
const aventuraSection = document.getElementById("aventura-section");
const butonInapoi = document.getElementById("inapoi-acasa");

if (butonAventura && aventuraSection && butonInapoi) {
    butonAventura.addEventListener("click", function () {
        document.querySelectorAll("main > section").forEach(function (sectiune) {
            sectiune.hidden = true;
        });

        aventuraSection.hidden = false;
    });

    butonInapoi.addEventListener("click", function () {
        aventuraSection.hidden = true;

        document.querySelectorAll("main > section").forEach(function (sectiune) {
            if (sectiune.id !== "aventura-section") {
                sectiune.hidden = false;
            }
        });
    });
}

// ===== NIVELURI AVENTURĂ =====

const niveluriAventura = document.querySelectorAll(".adventure-node");

niveluriAventura.forEach(function(nivel) {
    nivel.addEventListener("click", function() {

        if (nivel.classList.contains("locked")) {
            alert("🔒 Acest nivel este încă blocat! Termină mai întâi misiunea anterioară.");
            return;
        }

        const numarNivel = nivel.dataset.level;

if (numarNivel === "1") {
    aventuraSection.querySelector(".adventure-header").hidden = true;
    aventuraSection.querySelector(".adventure-map").hidden = true;

    document.getElementById("misiune-container").hidden = false;
}

    });
});
/* =========================
           CULORI ȘI FONTURI
           ========================= */

        :root {
            --roz: #E85D9E;
            --aqua: #159A9C;
            --text: #243447;
            --fundal: #FFF8FC;
            --alb: #FFFFFF;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: Arial, sans-serif;
            background-color: var(--fundal);
            color: var(--text);
        }

        /* =========================
           HEADER
           ========================= */

        header {
            height: 80px;
            background-color: var(--alb);
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 50px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .logo {
            font-family: "Trebuchet MS", sans-serif;
            font-size: 26px;
            font-weight: bold;
            color: var(--roz);
        }

        .header-buttons {
            display: flex;
            gap: 12px;
        }

        .small-button {
            border: none;
            background-color: #f3f3f3;
            border-radius: 50%;
            width: 42px;
            height: 42px;
            font-size: 20px;
            cursor: pointer;
        }

        /* =========================
           CONȚINUT PRINCIPAL
           ========================= */

        main {
            max-width: 1100px;
            margin: 0 auto;
            padding: 45px 25px;
        }

        .welcome {
            margin-bottom: 30px;
        }

        .welcome h1 {
            font-family: "Trebuchet MS", sans-serif;
            font-size: 38px;
            color: var(--text);
            margin-bottom: 8px;
        }

        .welcome p {
            font-size: 18px;
        }

        /* =========================
           CARDURI
           ========================= */

        .cards {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
            margin-bottom: 35px;
        }

        .card {
            background-color: var(--alb);
            border-radius: 20px;
            padding: 28px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .card h2 {
            font-family: "Trebuchet MS", sans-serif;
            font-size: 24px;
            margin-bottom: 20px;
        }

        /* =========================
           PROGRES
           ========================= */

        .level {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            font-weight: bold;
        }

        .progress-bar {
            width: 100%;
            height: 18px;
            background-color: #E6E6E6;
            border-radius: 20px;
            overflow: hidden;
            margin-bottom: 15px;
        }

       .progress {
    width: 0%;
    height: 100%;
    background-color: var(--aqua);
    border-radius: 20px;
    transition: width 0.4s ease;
}

        .xp {
            font-size: 17px;
            font-weight: bold;
            color: var(--aqua);
        }

        /* =========================
           PROVOCAREA ZILEI
           ========================= */

        .challenge {
            border: 3px solid var(--roz);
        }

        .challenge-icon {
            font-size: 42px;
            margin-bottom: 10px;
        }

        .challenge h2 {
            color: var(--roz);
        }

        .challenge p {
            font-size: 17px;
            line-height: 1.5;
            margin-bottom: 20px;
        }

        .start-button {
            border: none;
            background-color: var(--roz);
            color: white;
            font-family: "Trebuchet MS", sans-serif;
            font-size: 17px;
            font-weight: bold;
            padding: 13px 25px;
            border-radius: 12px;
            cursor: pointer;
        }

        .start-button:hover {
            opacity: 0.85;
        }

        /* =========================
           NAVIGARE
           ========================= */

        .navigation-title {
            font-family: "Trebuchet MS", sans-serif;
            font-size: 25px;
            margin-bottom: 18px;
        }

        .navigation {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
        }

        .nav-button {
            background-color: var(--alb);
            border: 2px solid #eeeeee;
            border-radius: 16px;
            padding: 20px 10px;
            text-align: center;
            cursor: pointer;
            transition: 0.2s;
        }

        .nav-button:hover {
            border-color: var(--aqua);
            transform: translateY(-3px);
        }

        .nav-icon {
            display: block;
            font-size: 30px;
            margin-bottom: 8px;
        }

        .nav-text {
            font-family: "Trebuchet MS", sans-serif;
            font-weight: bold;
            font-size: 15px;
        }

        /* =========================
           RESPONSIVE
           ========================= */

        @media (max-width: 750px) {

            header {
                padding: 0 20px;
            }

            main {
                padding: 30px 15px;
            }

            .cards {
                grid-template-columns: 1fr;
            }

            .navigation {
                grid-template-columns: 1fr 1fr;
            }

            .welcome h1 {
                font-size: 30px;
            }
        }
#progres-container {
    width: 100%;
    height: 12px;
    background-color: #ddd;
    border-radius: 10px;
    margin: 15px 0;
    overflow: hidden;
}

#progres {
    width: 0%;
    height: 100%;
    background-color: #159A9C;
    border-radius: 10px;
    transition: width 0.3s ease;
}

#procent {
    text-align: center;
    font-weight: bold;
    color: #243447;
}

/* ===== HARTA AVENTURII ===== */

#adventure-map {
    display: flex;
    flex-direction: column;
    align-items: center;
}

#aventura-section {
    padding: 20px 10px;
}

.adventure-header {
    text-align: center;
    margin-bottom: 30px;
}

.adventure-header h2 {
    color: #E85D9E;
    font-size: 28px;
}

.adventure-header p {
    color: #243447;
    font-size: 16px;
}

.adventure-map {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 20px 10px;
    border-radius: 25px;
    background: linear-gradient(
        180deg,
        #E5F7FF,
        #F4E9FF,
        #E4F8EA,
        #FFF3D6
    );
}

.adventure-node {
    width: 85%;
    max-width: 320px;
    padding: 18px;
    text-align: center;
    border-radius: 22px;
    background: #FFFFFF;
    box-shadow: 0 5px 12px rgba(80, 90, 120, 0.12);
    border: 3px solid #E8DDF8;
    transition: transform 0.2s;
}

.adventure-node.unlocked {
    border-color: #A8DFC5;
    cursor: pointer;
}

.adventure-node.locked {
    opacity: 0.65;
    background: #F5F1FA;
}

.adventure-node.unlocked:hover {
    transform: scale(1.04);
}

.node-icon {
    display: block;
    font-size: 42px;
    margin-bottom: 8px;
}

.adventure-node h3 {
    color: #243447;
    margin: 5px 0;
}

.adventure-node p {
    color: #77728C;
    margin: 5px 0;
}

.node-status {
    display: inline-block;
    margin-top: 8px;
    padding: 6px 12px;
    border-radius: 15px;
    background: #E5F7EE;
    color: #347B5B;
    font-size: 13px;
}

.locked .node-status {
    background: #EEE8F5;
    color: #81758F;
}

.adventure-path {
    font-size: 28px;
    padding: 2px;
}

#adventure-map .adventure-node {
    box-sizing: border-box;
}

@media (max-width: 600px) {
    .adventure-node {
        width: 95%;
    }

    .adventure-header h2 {
        font-size: 23px;
    }
}
