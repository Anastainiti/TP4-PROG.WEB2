const readline = require('readline');

// ==========================================
// 1. CONVERSION DE DEVISES (Arrow Functions)
// ==========================================
const madToEur = (montant) => montant * 0.093;
const madToUsd = (montant) => montant * 0.099;
const madToGbp = (montant) => montant * 0.080;

// Fonction générique pour convertir et afficher les devises
function convertir(montant, fonctionConversion, nomDevise) {
  const resultat = fonctionConversion(montant);
  console.log(`${nomDevise} : ${resultat.toFixed(2)}`);
}

// ==========================================
// 2. CONVERSION DE TEMPÉRATURES (Arrow Functions)
// ==========================================
const celsiusToFahrenheit = (c) => c * 9 / 5 + 32;
const celsiusToKelvin = (c) => c + 273.15;

// Fonction pour générer le tableau des températures
function tableConversions(tempMin, tempMax, pas) {
  console.log(`=== Tableau de températures (${tempMin}°C → ${tempMax}°C, pas ${pas}) ===`);
  console.log("Celsius | Fahrenheit | Kelvin");
  console.log("--------|------------|--------");

  for (let c = tempMin; c <= tempMax; c += pas) {
    const f = celsiusToFahrenheit(c).toFixed(2);
    const k = celsiusToKelvin(c).toFixed(2);
    
    // padStart/padEnd servent juste à aligner proprement les colonnes comme l'exemple
    const cStr = c.toString().padStart(4);
    const fStr = f.padStart(9);
    const kStr = k.padStart(8);
    
    console.log(`${cStr}    | ${fStr}   | ${kStr}`);
  }
}

// ==========================================
// 3. LECTURE CLAVIER ET EXÉCUTION
// ==========================================
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Poser les questions à l'utilisateur
rl.question("Entrez le montant en MAD : ", (reponseMad) => {
  rl.question("Entrez la température en Celsius : ", (reponseTemp) => {
    
    const montantMAD = parseFloat(reponseMad);
    const tempCelsius = parseFloat(reponseTemp);

    console.log("\n"); // Saut de ligne pour l'affichage des résultats

    // --- Affichage Devises ---
    console.log(`=== Conversions pour ${montantMAD} MAD ===`);
    convertir(montantMAD, madToEur, "EUR");
    convertir(montantMAD, madToUsd, "USD");
    convertir(montantMAD, madToGbp, "GBP");

    console.log("\n"); // Saut de ligne

    // --- Affichage Tableau Températures ---
    // On utilise ici les valeurs demandées par l'énoncé (0 à 40, pas de 10)
    tableConversions(0, 40, 10);

    rl.close();
  });
});