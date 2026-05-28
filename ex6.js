const readline = require('readline-sync');

// =========================================================================
// 1. DÉFINITION DES FONCTIONS DE GESTION DES CONTACTS
// =========================================================================

// Utilisation d'une Closure pour auto-incrémenter l'ID de manière sécurisée
const creerContact = (function () {
  let compteurId = 0; // Variable privée préservée par la closure

  return function (nom, prenom, telephone, email, ville) {
    compteurId++;
    // Formate l'ID sur 3 chiffres (ex: 1 -> "001")
    const idFormate = String(compteurId).padStart(3, '0');
    
    return {
      id: idFormate,
      nom,
      prenom,
      telephone,
      email,
      ville
    };
  };
})();

// Recherche insensible à la casse dans le nom, prénom ou la ville
function rechercherContacts(contacts, motCle) {
  const codeNettoye = motCle.toLowerCase();
  return contacts.filter(c => 
    c.nom.toLowerCase().includes(codeNettoye) ||
    c.prenom.toLowerCase().includes(codeNettoye) ||
    c.ville.toLowerCase().includes(codeNettoye)
  );
}

// Trie les contacts selon la clé ("nom", "prenom", "ville") grâce à une arrow function
function trierContacts(contacts, cle) {
  return [...contacts].sort((a, b) => a[cle].localeCompare(b[cle]));
}

// Formate un contact en une seule ligne alignée et lisible
function formaterContact(contact) {
  const nomComplet = `${contact.nom} ${contact.prenom}`.padEnd(20);
  const villeFormatee = contact.ville.padEnd(12);
  return `[${contact.id}] ${nomComplet} — ${villeFormatee} | ${contact.telephone} | ${contact.email}`;
}


// =========================================================================
// 2. INITIALISATION ET MENU INTERACTIF
// =========================================================================

// Données initiales pour tester le programme (comme dans l'exemple)
let listeContacts = [
  creerContact('Benali', 'Mohamed', '0661234567', 'm.benali@gmail.com', 'Casablanca'),
  creerContact('Tazi', 'Youssef', '0683456789', 'y.tazi@mail.com', 'Fès'),
  creerContact('El Fassi', 'Sara', '0672345678', 'sara.elfassi@mail.com', 'Rabat')
];

let continuer = true;

while (continuer) {
  console.log("\n===== Carnet d'adresses =====");
  console.log("1. Ajouter un contact");
  console.log("2. Rechercher");
  console.log("3. Afficher tous (triés par nom)");
  console.log("4. Quitter");
  
  // Lecture synchrone du choix
  const choix = readline.question("> ");

  switch (choix) {
    case '1':
      console.log("\n--- Ajouter un nouveau contact ---");
      const nom = readline.question("Nom : ");
      const prenom = readline.question("Prénom : ");
      const telephone = readline.question("Téléphone : ");
      const email = readline.question("Email : ");
      const ville = readline.question("Ville : ");
      
      const nouveau = creerContact(nom, prenom, telephone, email, ville);
      listeContacts.push(nouveau);
      console.log("✅ Contact ajouté avec succès !");
      break;

    case '2':
      console.log("\n--- Rechercher un contact ---");
      const motCle = readline.question("Entrez un nom, prénom ou ville : ");
      const resultats = rechercherContacts(listeContacts, motCle);
      
      console.log(`\nRésultat(s) trouvé(s) (${resultats.length}) :`);
      if (resultats.length === 0) {
        console.log("Aucun contact ne correspond à cette recherche.");
      } else {
        resultats.forEach(c => console.log(formaterContact(c)));
      }
      break;

    case '3':
      console.log("\n--- Liste de tous les contacts (Triés par Nom) ---");
      if (listeContacts.length === 0) {
        console.log("Le carnet d'adresses est vide.");
      } else {
        const contactsTries = trierContacts(listeContacts, 'nom');
        contactsTries.forEach(c => console.log(formaterContact(c)));
      }
      break;

    case '4':
      console.log("\nAu revoir !");
      continuer = false;
      break;

    default:
      console.log("❌ Choix invalide. Veuillez entrer un nombre entre 1 et 4.");
  }
}