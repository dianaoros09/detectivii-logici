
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

const misiuneContainer = document.getElementById("misiune-container");
const hartaAventura = aventuraSection.querySelector(".adventure-map");
const antetAventura = aventuraSection.querySelector(".adventure-header");

niveluriAventura.forEach(function(nivel) {

    nivel.addEventListener("click", function() {

        if (nivel.classList.contains("locked")) {
            alert("🔒 Acest nivel este încă blocat!");
            return;
        }

        const numarNivel = nivel.dataset.level;

        if (numarNivel === "1") {

            antetAventura.hidden = true;
            hartaAventura.hidden = true;
            misiuneContainer.hidden = false;

            indexMisiune = 0;
            scorMisiune = 0;

            afiseazaIntrebareMisiune();
        }

    });

});


// ===== ÎNTREBĂRILE MISIUNII =====

const intrebariMisiune = [

    {
        text: "🏡 În sat sunt 4 case. Fiecare are 3 ferestre. Câte ferestre sunt în total?",
        variante: ["7", "12", "16"],
        corect: 1
    },

    {
        text: "🔎 Un detectiv găsește șirul: 2, 5, 8, 11, __. Ce număr urmează?",
        variante: ["13", "14", "15"],
        corect: 1
    },

    {
        text: "🕵️ Ana este mai înaltă decât Maria. Maria este mai înaltă decât Ioana. Cine este cea mai scundă?",
        variante: ["Ana", "Maria", "Ioana"],
        corect: 2
    },

    {
        text: "🔐 Codul secret este format din dublul lui 6 plus 3. Care este codul?",
        variante: ["12", "15", "18"],
        corect: 1
    },

    {
        text: "🌟 Într-un coș sunt 10 mere. Detectivul ia toate merele în afară de 3. Câte mere rămân în coș?",
        variante: ["3", "7", "10"],
        corect: 0
    }

];

let indexMisiune = 0;
let scorMisiune = 0;
let raspunsDatMisiune = false;


// ===== AFIȘAREA ÎNTREBĂRILOR =====

function afiseazaIntrebareMisiune() {

    const intrebare = intrebariMisiune[indexMisiune];

    document.getElementById("progres-misiune").textContent =
        "Întrebarea " + (indexMisiune + 1) +
        " din " + intrebariMisiune.length;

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


// ===== VERIFICAREA RĂSPUNSURILOR =====

function verificaRaspunsMisiune(alegere) {

    if (raspunsDatMisiune) return;

    raspunsDatMisiune = true;

    const intrebare = intrebariMisiune[indexMisiune];

    const zona = document.getElementById("raspunsuri-misiune");
    const mesaj = document.getElementById("mesaj-misiune");

    if (alegere === intrebare.corect) {

        scorMisiune += 10;

        mesaj.textContent =
            "🎉 Corect! Ai câștigat 10 XP!";

    } else {

        mesaj.textContent =
            "💡 Nu chiar! Răspunsul corect era: " +
            intrebare.variante[intrebare.corect];

    }

    document.getElementById("scor-misiune").textContent =
        "⭐ " + scorMisiune + " XP";

    zona.querySelectorAll("button").forEach(function(buton) {
        buton.disabled = true;
    });

    const urmator = document.createElement("button");

    urmator.classList.add("start-button");

    urmator.textContent =
        indexMisiune === intrebariMisiune.length - 1
            ? "Finalizează misiunea 🏆"
            : "Următoarea întrebare →";

    urmator.addEventListener("click", function() {

        indexMisiune++;

        if (indexMisiune < intrebariMisiune.length) {

            afiseazaIntrebareMisiune();

        } else {

            finalizeazaMisiune();

        }

    });

    zona.appendChild(urmator);

}


// ===== FINALIZAREA MISIUNII =====

function finalizeazaMisiune() {

    document.getElementById("progres-misiune").textContent =
        "🏆 Misiune finalizată!";

    document.getElementById("intrebare-misiune").textContent =
        "🎉 Felicitări, detectivule! Ai descoperit misterul satului!";

    document.getElementById("raspunsuri-misiune").innerHTML = "";

    document.getElementById("mesaj-misiune").textContent =
        "Ai obținut " + scorMisiune +
        " XP din 50 posibile!";

    const butonReincepere = document.createElement("button");

    butonReincepere.classList.add("start-button");
    butonReincepere.textContent = "🔄 Reia misiunea";

    butonReincepere.addEventListener("click", function() {

        indexMisiune = 0;
        scorMisiune = 0;

        afiseazaIntrebareMisiune();

    });

    document.getElementById("raspunsuri-misiune")
        .appendChild(butonReincepere);

}


// ===== ÎNAPOI LA HARTĂ =====

document.getElementById("inapoi-harta").addEventListener("click", function() {

    misiuneContainer.hidden = true;

    antetAventura.hidden = false;
    hartaAventura.hidden = false;

});


 // ===== MISIUNEA SATUL MISTERIOS =====

const intrebariMisiune = [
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
];

let indexMisiune = 0;
let scorMisiune = 0;
let raspunsDatMisiune = false;

function afiseazaIntrebareMisiune() {
    const intrebare = intrebariMisiune[indexMisiune];

    document.getElementById("progres-misiune").textContent =
        "Întrebarea " + (indexMisiune + 1) +
        " din " + intrebariMisiune.length;

    document.getElementById("intrebare-misiune").textContent =
        intrebare.text;

    document.getElementById("mesaj-misiune").textContent = "";

    const zona = document.getElementById("raspunsuri-misiune");
    zona.innerHTML = "";
    raspunsDatMisiune = false;

    intrebare.variante.forEach(function(varianta, i) {
        const buton = document.createElement("button");
        buton.textContent = varianta;

        buton.addEventListener("click", function() {
            verificaRaspunsMisiune(i);
        });

        zona.appendChild(buton);
    });
}

function verificaRaspunsMisiune(alegere) {
    if (raspunsDatMisiune) return;

    raspunsDatMisiune = true;

    const intrebare = intrebariMisiune[indexMisiune];
    const zona = document.getElementById("raspunsuri-misiune");
    const mesaj = document.getElementById("mesaj-misiune");

    if (alegere === intrebare.corect) {
        scorMisiune += 10;
        mesaj.textContent = "Corect! Ai câștigat 10 XP! ⭐";
    } else {
        mesaj.textContent =
            "Nu chiar! Răspunsul corect era: " +
            intrebare.variante[intrebare.corect];
    }

    zona.querySelectorAll("button").forEach(function(buton) {
        buton.disabled = true;
    });

    const urmator = document.createElement("button");

    urmator.textContent =
        indexMisiune === intrebariMisiune.length - 1
            ? "Finalizează misiunea"
            : "Următoarea întrebare →";

    urmator.addEventListener("click", function() {
        indexMisiune++;

        if (indexMisiune < intrebariMisiune.length) {
            afiseazaIntrebareMisiune();
        } else {
            finalizeazaMisiune();
        }
    });

    zona.appendChild(urmator);
}

function finalizeazaMisiune() {
    document.getElementById("intrebare-misiune").textContent =
        "🎉 Ai terminat Satul Misterios!";

    document.getElementById("progres-misiune").textContent =
        "Misiune finalizată!";

    document.getElementById("raspunsuri-misiune").innerHTML = "";

    document.getElementById("mesaj-misiune").textContent =
        "Ai obținut " + scorMisiune +
        " XP din 50 posibile! Felicitări, detectivule!";
}

// Revenire la hartă

document.getElementById("inapoi-harta").addEventListener("click", function() {
    document.getElementById("misiune-container").hidden = true;

    aventuraSection.querySelector(".adventure-header").hidden = false;
    aventuraSection.querySelector(".adventure-map").hidden = false;
});
