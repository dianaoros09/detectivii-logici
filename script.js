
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
    xpTotal += 10;
    salveazaProgresAventura();
    actualizeazaProgresAventura();
        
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

// ========================================
// AVENTURA - PROGRES, XP SI INSIGNE
// ========================================

// 1. SALVAREA PROGRESULUI

const XP_INITIAL = 350;

const xpSalvat = localStorage.getItem("xpTotal");

let xpTotal = xpSalvat === null
    ? XP_INITIAL
    : Number(xpSalvat);

if (!Number.isFinite(xpTotal)) {
    xpTotal = XP_INITIAL;
}

let misiuniFinalizate = JSON.parse(
    localStorage.getItem("misiuniFinalizate") || "[]"
);

let insigneObtinue = JSON.parse(
    localStorage.getItem("insigneObtinue") || "[]"
);

let nivelDeblocat = Number(
    localStorage.getItem("nivelDeblocat") || 1
);

nivelDeblocat = Math.max(1, nivelDeblocat);


// 2. ELEMENTELE HTML

const niveluriAventura =
    document.querySelectorAll(".adventure-node");

const misiuneContainer =
    document.getElementById("misiune-container");

const hartaAventura =
    aventuraSection.querySelector(".adventure-map");

const antetAventura =
    aventuraSection.querySelector(".adventure-header");

const xpElement =
    document.getElementById("xp-total");

const insigneElement =
    document.getElementById("insigne-total");


// 3. DATELE CELOR CINCI MISIUNI

const misiuni = [

    {
        titlu: "🏡 Satul misterios",
        insigna: "🏡 Detectivul satului",
        intrebari: [
            {
                text: "Într-un sat sunt 3 case. Fiecare are 2 ferestre. Câte ferestre sunt?",
                variante: ["5", "6", "8"],
                corect: 1
            },
            {
                text: "Ce număr lipsește: 3, 6, 9, __, 15?",
                variante: ["10", "12", "13"],
                corect: 1
            },
            {
                text: "Ana este mai mare decât Maria, iar Maria decât Ioana. Cine este cea mai mică?",
                variante: ["Ana", "Maria", "Ioana"],
                corect: 2
            },
            {
                text: "Dacă astăzi este marți, ce zi va fi peste 3 zile?",
                variante: ["Joi", "Vineri", "Sâmbătă"],
                corect: 1
            },
            {
                text: "Un fermier are 5 oi. Toate în afară de 2 pleacă. Câte rămân?",
                variante: ["2", "3", "5"],
                corect: 0
            }
        ]
    },

    {
        titlu: "🌳 Pădurea secretelor",
        insigna: "🌳 Exploratorul pădurii",
        intrebari: [
            {
                text: "Ce număr urmează: 4, 8, 12, 16, ...?",
                variante: ["18", "20", "22"],
                corect: 1
            },
            {
                text: "Care simbol este diferit: ⭐ ⭐ 🌙 ⭐?",
                variante: ["Primul", "Al treilea", "Al patrulea"],
                corect: 1
            },
            {
                text: "Ai 3 mere și primești încă 4. Câte ai?",
                variante: ["6", "7", "8"],
                corect: 1
            },
            {
                text: "Ce literă urmează: A, C, E, G, ...?",
                variante: ["H", "I", "J"],
                corect: 1
            },
            {
                text: "Toate florile din grădină sunt roșii. Trandafirul este o floare din grădină. Ce culoare are?",
                variante: ["Roșie", "Albastră", "Nu știm"],
                corect: 0
            }
        ]
    },

    {
        titlu: "🏰 Castelul enigmelor",
        insigna: "🏰 Maestrul enigmelor",
        intrebari: [
            {
                text: "Dacă 5 creioane costă 10 lei, cât costă un creion?",
                variante: ["2 lei", "5 lei", "10 lei"],
                corect: 0
            },
            {
                text: "Ce număr urmează: 1, 4, 9, 16, ...?",
                variante: ["20", "25", "30"],
                corect: 1
            },
            {
                text: "Toți detectivii sunt atenți. Alex este detectiv. Ce putem spune?",
                variante: ["Alex este atent", "Alex este profesor", "Nu știm"],
                corect: 0
            },
            {
                text: "Care număr este mai mare?",
                variante: ["0,8", "0,5", "Sunt egale"],
                corect: 0
            },
            {
                text: "Dacă ieri a fost luni, ce zi este mâine?",
                variante: ["Marți", "Miercuri", "Joi"],
                corect: 1
            }
        ]
    },

    {
        titlu: "🚂 Trenul misterios",
        insigna: "🚂 Călătorul isteț",
        intrebari: [
            {
                text: "Trenul are 4 vagoane. În fiecare sunt 6 persoane. Câte persoane sunt?",
                variante: ["20", "24", "28"],
                corect: 1
            },
            {
                text: "Ce număr urmează: 100, 90, 80, 70, ...?",
                variante: ["50", "60", "65"],
                corect: 1
            },
            {
                text: "Un tren pleacă la 10:00 și călătorește 2 ore. Când ajunge?",
                variante: ["11:00", "12:00", "13:00"],
                corect: 1
            },
            {
                text: "Care număr nu se potrivește: 2, 4, 6, 9, 8?",
                variante: ["4", "6", "9"],
                corect: 2
            },
            {
                text: "Dacă 3 bilete costă 15 lei, cât costă 2 bilete?",
                variante: ["5 lei", "10 lei", "15 lei"],
                corect: 1
            }
        ]
    },

    {
        titlu: "💎 Comoara pierdută",
        insigna: "💎 Descoperitorul comorii",
        intrebari: [
            {
                text: "Ce număr urmează: 2, 6, 18, 54, ...?",
                variante: ["108", "162", "216"],
                corect: 1
            },
            {
                text: "Un număr înmulțit cu 4 este 36. Care este numărul?",
                variante: ["8", "9", "10"],
                corect: 1
            },
            {
                text: "Dacă toate diamantele sunt pietre prețioase și rubinul este o piatră prețioasă, este sigur că rubinul este diamant?",
                variante: ["Da", "Nu", "Nu se poate concluziona"],
                corect: 2
            },
            {
                text: "Care este jumătatea lui 3/4?",
                variante: ["1/4", "3/8", "2/4"],
                corect: 1
            },
            {
                text: "Un cod are suma cifrelor egală cu 12. Care variantă respectă regula?",
variante: ["345", "425", "531"],
corect: 0
            }
        ]
    }

];


// 4. VARIABILELE MISIUNII

let nivelCurent = 1;
let indexMisiune = 0;
let scorMisiune = 0;
let raspunsDatMisiune = false;


// 5. SALVAREA SI AFISAREA PROGRESULUI

function salveazaProgresAventura() {

    localStorage.setItem("xpTotal", xpTotal);

    localStorage.setItem(
        "misiuniFinalizate",
        JSON.stringify(misiuniFinalizate)
    );

    localStorage.setItem(
        "insigneObtinue",
        JSON.stringify(insigneObtinue)
    );

    localStorage.setItem(
        "nivelDeblocat",
        nivelDeblocat
    );

}

function actualizeazaProgresAventura() {

    xpElement.textContent = "⭐ " + xpTotal + " XP";

    insigneElement.textContent =
        "🏅 Insigne obținute: " +
        insigneObtinue.length + "/5";

    niveluriAventura.forEach(function(nivel) {

        const numar = Number(nivel.dataset.level);

        const status = nivel.querySelector(".node-status");

        nivel.classList.toggle(
            "locked",
            numar > nivelDeblocat
        );

        nivel.classList.toggle(
            "unlocked",
            numar <= nivelDeblocat
        );

        if (misiuniFinalizate.includes(numar)) {

            status.textContent = "🏆 Finalizat";

        } else if (numar <= nivelDeblocat) {

            status.textContent = "🔓 Disponibil";

        } else {

            status.textContent = "🔒 Blocat";

        }

    });

}


// 6. DESCHIDEREA UNEI MISIUNI

function deschideMisiune(nivel) {

    nivelCurent = nivel;

    indexMisiune = 0;
    scorMisiune = 0;

    const misiune = misiuni[nivel - 1];

    misiuneContainer.querySelector("h2").textContent =
        misiune.titlu;

    antetAventura.hidden = true;
    hartaAventura.hidden = true;

    misiuneContainer.hidden = false;

    afiseazaIntrebareMisiune();

}


// 7. AFISAREA INTREBARILOR

function afiseazaIntrebareMisiune() {

    const intrebari = misiuni[nivelCurent - 1].intrebari;

    const intrebare = intrebari[indexMisiune];

    document.getElementById("progres-misiune").textContent =
        "Întrebarea " + (indexMisiune + 1) +
        " din " + intrebari.length;

    document.getElementById("scor-misiune").textContent =
        "⭐ " + scorMisiune + " XP";

    document.getElementById("intrebare-misiune").textContent =
        intrebare.text;

    document.getElementById("mesaj-misiune").textContent = "";

    const zona = document.getElementById("raspunsuri-misiune");

    zona.innerHTML = "";

    raspunsDatMisiune = false;

    intrebare.variante.forEach(function(varianta, i) {

        const buton = document.createElement("button");

        buton.textContent = varianta;
        buton.classList.add("mission-answer");

        buton.addEventListener("click", function() {

            verificaRaspunsMisiune(i);

        });

        zona.appendChild(buton);

    });

}


// 8. VERIFICAREA RASPUNSURILOR

function verificaRaspunsMisiune(alegere) {

    if (raspunsDatMisiune) return;

    raspunsDatMisiune = true;

    const intrebare =
        misiuni[nivelCurent - 1].intrebari[indexMisiune];

    const zona = document.getElementById("raspunsuri-misiune");

    const mesaj = document.getElementById("mesaj-misiune");

    if (alegere === intrebare.corect) {

        scorMisiune += 10;

        mesaj.textContent =
            "🎉 Corect! Ai câștigat 10 XP!";

    } else {

        mesaj.textContent =
            "💡 Răspunsul corect era: " +
            intrebare.variante[intrebare.corect];

    }

    document.getElementById("scor-misiune").textContent =
        "⭐ " + scorMisiune + " XP";

    zona.querySelectorAll(".mission-answer").forEach(function(buton) {

        buton.disabled = true;

    });

    const urmator = document.createElement("button");

    urmator.classList.add("start-button");

    urmator.textContent =
        indexMisiune === intrebareLista().length - 1
            ? "Finalizează misiunea 🏆"
            : "Următoarea întrebare →";

    urmator.addEventListener("click", function() {

        indexMisiune++;

        if (indexMisiune < intrebareLista().length) {

            afiseazaIntrebareMisiune();

        } else {

            finalizeazaMisiune();

        }

    });

    zona.appendChild(urmator);

}

function intrebareLista() {

    return misiuni[nivelCurent - 1].intrebari;

}


// 9. FINALIZAREA MISIUNII SI RECOMPENSELE

function finalizeazaMisiune() {

    const misiune = misiuni[nivelCurent - 1];

    const primaFinalizare =
        !misiuniFinalizate.includes(nivelCurent);

    let bonus = 0;

    if (primaFinalizare) {

        // Salvăm misiunea finalizată
        misiuniFinalizate.push(nivelCurent);

        // Bonus de 20 XP pentru finalizarea misiunii
        bonus = 20;

        xpTotal += scorMisiune + bonus;

        // Acordăm insigna
        insigneObtinue.push(misiune.insigna);

        // Deblocăm următorul sat
        nivelDeblocat = Math.max(
            nivelDeblocat,
            Math.min(5, nivelCurent + 1)
        );

    }

    salveazaProgresAventura();

    actualizeazaProgresAventura();

    document.getElementById("progres-misiune").textContent =
        "🏆 Misiune finalizată!";

    document.getElementById("scor-misiune").textContent =
        "⭐ " + scorMisiune + " XP";

    document.getElementById("intrebare-misiune").textContent =
        "🎉 Felicitări, detectivule!";

    document.getElementById("raspunsuri-misiune").innerHTML = "";

    let mesajFinal =
        "Ai obținut " + scorMisiune + " XP din răspunsuri.";

    if (primaFinalizare) {

        mesajFinal +=
            " Ai primit încă 20 XP bonus și insigna: " +
            misiune.insigna + "!";

        if (nivelCurent < 5) {

            mesajFinal +=
                " Următoarea locație a fost deblocată! 🔓";

        } else {

            mesajFinal +=
                " Ai terminat întreaga aventură! 🏆";

        }

    } else {

        mesajFinal +=
            " Ai mai parcurs această misiune, deci recompensele nu se acordă din nou.";

    }

    document.getElementById("mesaj-misiune").textContent =
        mesajFinal;

}


// 10. REVENIREA LA HARTA AVENTURII

document.getElementById("inapoi-harta").addEventListener(
    "click",
    function() {

        misiuneContainer.hidden = true;

        antetAventura.hidden = false;

        hartaAventura.hidden = false;

        actualizeazaProgresAventura();

    }
);


// 11. CLICK PE SATE

niveluriAventura.forEach(function(nivel) {

    nivel.addEventListener("click", function() {

        const numarNivel = Number(nivel.dataset.level);

        if (numarNivel > nivelDeblocat) {

            alert("🔒 Termină misiunea anterioară pentru a debloca acest sat!");

            return;

        }

        deschideMisiune(numarNivel);

    });

});


// 12. INITIALIZAREA PROGRESULUI LA DESCHIDEREA SITE-ULUI

actualizeazaProgresAventura();



