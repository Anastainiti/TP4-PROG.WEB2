// =========================================================================
// 1. LES FONCTIONS D'ANALYSE DE BUDGET
// =========================================================================

// Ajoute une nouvelle dépense et retourne le tableau mis à jour
function ajouterDepense(depenses, description, montant, categorie) {
  depenses.push({ description, montant, categorie });
  return depenses;
}

// Calcule les totaux accumulés par catégorie
function totalParCategorie(depenses) {
  return depenses.reduce((totaux, depense) => {
    const cat = depense.categorie;
    // Si la catégorie n'existe pas encore dans l'objet, on l'initialise à 0
    if (!totaux[cat]) {
      totaux[cat] = 0;
    }
    totaux[cat] += depense.montant;
    return totaux;
  }, {}); // {} initialise le "reduce" avec un objet vide
}

// Filtre les dépenses supérieures à un certain seuil (fonction anonyme)
function depensesSupA(depenses, seuil) {
  return depenses.filter(function(depense) {
    return depense.montant > seuil;
  });
}

// Applique une fonction de transformation sur chaque montant
function appliquerSurDepenses(depenses, transformation) {
  return depenses.map(depense => {
    return {
      ...depense, // On copie le reste de l'objet (description, categorie)
      montant: transformation(depense.montant) // On transforme uniquement le montant
    };
  });
}

// Génère et affiche le rapport de budget mensuel complet
function rapportMensuel(depenses, budget) {
  // Calcul du total général
  const totalDepense = depenses.reduce((sum, d) => sum + d.montant, 0);
  const budgetRestant = budget - totalDepense;

  // Analyse des catégories
  const totauxCat = totalParCategorie(depenses);
  
  // Trouver la catégorie la plus coûteuse
  let categoriePlusCouteuse = "";
  let maxCatMontant = 0;
  for (const cat in totauxCat) {
    if (totauxCat[cat] > maxCatMontant) {
      maxCatMontant = totauxCat[cat];
      categoriePlusCouteuse = cat;
    }
  }

  // Obtenir le Top 3 des dépenses les plus élevées
  // On trie une copie du tableau du plus grand au plus petit montant, puis prend les 3 premiers
  const top3 = [...depenses]
    .sort((a, b) => b.montant - a.montant)
    .slice(0, 3);

  // --- AFFICHAGE DU RAPPORT ---
  console.log(`===== Rapport Mensuel — Budget : ${budget} DH =====`);
  console.log(`Total dépensé     : ${totalDepense} DH`);
  console.log(`Budget restant    : ${budgetRestant} DH\n`);

  console.log("Par catégorie :");
  for (const cat in totauxCat) {
    console.log(`  ${cat.padEnd(12)} : ${totauxCat[cat]} DH`);
  }
  
  console.log(`\nCatégorie la plus coûteuse : ${categoriePlusCouteuse}\n`);

  console.log("Top 3 des dépenses :");
  top3.forEach((d, index) => {
    console.log(`  ${index + 1}. ${d.description.padEnd(18)} : ${d.montant} DH`);
  });
}


// =========================================================================
// 2. DONNÉES DE TEST & SIMULATIONS
// =========================================================================

let depenses = [
  { description: 'Courses supermarché', montant: 350, categorie: 'alimentation' },
  { description: 'Abonnement internet',  montant: 200, categorie: 'factures'     },
  { description: 'Restaurant',           montant: 180, categorie: 'alimentation' },
  { description: 'Essence',              montant: 250, categorie: 'transport'    },
  { description: 'Cinéma',               montant:  80, categorie: 'loisirs'      },
  { description: 'Électricité',          montant: 320, categorie: 'factures'     },
  { description: 'Bus mensuel',          montant: 120, categorie: 'transport'    },
];

// 1. Génération du rapport demandé dans l'énoncé
const budgetInitial = 2000;
rapportMensuel(depenses, budgetInitial);

console.log("\n--------------------------------------------------\n");

// 2. Test des autres fonctions demandées :
console.log("--- TEST : Dépenses supérieures à 200 DH ---");
console.log(depensesSupA(depenses, 200));

console.log("\n--- TEST : Simulation Inflation (+5% et arrondi à l'entier) ---");
const depensesInflatees = appliquerSurDepenses(depenses, (montant) => {
  return Math.round(montant * 1.05);
});
console.log(depensesInflatees);