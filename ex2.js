// ==========================================
// 1. LES FONCTIONS EXIGÉES
// ==========================================

// Calcule la moyenne d'un tableau de notes
function calculerMoyenne(notes) {
  if (notes.length === 0) return 0;
  const somme = notes.reduce((acc, note) => acc + note, 0);
  return somme / notes.length;
}

// Retourne la mention selon le barème
function obtenirMention(moyenne) {
  if (moyenne >= 18) return "Excellent";
  if (moyenne >= 16) return "Très Bien";
  if (moyenne >= 13) return "Bien";
  if (moyenne >= 10) return "Passable";
  return "Insuffisant";
}

// Filtre les étudiants selon un prédicat (condition)
function filtrerEtudiants(etudiants, predicat) {
  return etudiants.filter(predicat);
}

// Trie les étudiants de la meilleure à la moins bonne moyenne
function classerParMoyenne(etudiants) {
  return [...etudiants].sort((a, b) => {
    return calculerMoyenne(b.notes) - calculerMoyenne(a.notes);
  });
}

// Affiche le nom, la moyenne et la mention d'un étudiant
function afficherBulletin(etudiant) {
  const moyenne = calculerMoyenne(etudiant.notes);
  const mention = obtenirMention(moyenne);
  console.log(`${etudiant.nom.padEnd(8)} : ${moyenne.toFixed(2).padStart(5)} — ${mention}`);
}


// ==========================================
// 2. DONNÉES DE TEST & EXÉCUTION
// ==========================================

// Le tableau d'étudiants fourni
let etudiants = [
  { nom: 'Amina',   notes: [14, 16, 12, 18] },
  { nom: 'Youssef', notes: [8,  9,  7,  10] },
  { nom: 'Sara',    notes: [17, 19, 15, 20] },
  { nom: 'Karim',   notes: [11, 10, 13, 12] },
  { nom: 'Nadia',   notes: [6,  5,  8,   7] },
];

console.log("===== Résultats de la classe =====");

// 1. Classement et affichage des bulletins (Décroissant)
const etudiantsClasses = classerParMoyenne(etudiants);
etudiantsClasses.forEach(etudiant => afficherBulletin(etudiant));

console.log(""); // Saut de ligne pour séparer

// 2. Définition des prédicats pour le filtrage
const estAdmis = etudiant => calculerMoyenne(etudiant.notes) >= 10;
const aMentionBienOuPlus = etudiant => calculerMoyenne(etudiant.notes) >= 13;

// 3. Application du filtrage
const admis = filtrerEtudiants(etudiants, estAdmis);
const bienOuPlus = filtrerEtudiants(etudiants, aMentionBienOuPlus);

// 4. Formatage et affichage des résultats des filtres
const nomsAdmis = admis.map(e => e.nom).join(', ');
const nomsBienOuPlus = bienOuPlus.map(e => e.nom).join(', ');

console.log(`Admis (${etudiants.length} → ${admis.length}) : ${nomsAdmis}`);
console.log(`Mention Bien+ : ${nomsBienOuPlus}`);