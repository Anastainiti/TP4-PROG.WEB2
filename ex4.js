// =========================================================================
// 1. LES FONCTIONS DU SYSTÈME DE RÉSERVATION
// =========================================================================

// Convertit une chaîne "JJ/MM/AAAA" en un objet Date JavaScript
function chaineVersDate(chaineDate) {
  const [jour, mois, annee] = chaineDate.split('/').map(Number);
  // Attention : les mois commencent à 0 en JavaScript (0 = Janvier, 6 = Juillet)
  return new Date(annee, mois - 1, jour);
}

// Calcule le nombre de nuits entre deux dates au format "JJ/MM/AAAA"
function calculerNuits(dateArrivee, dateDepart) {
  const debut = chaineVersDate(dateArrivee);
  const fin = chaineVersDate(dateDepart);
  
  // Différence en millisecondes
  const differenceMs = fin - debut;
  
  // Conversion en jours (1 jour = 24h * 60min * 60s * 1000ms)
  const nbNuits = differenceMs / (1000 * 60 * 60 * 24);
  return Math.max(0, nbNuits); // Évite les nombres négatifs si erreur de saisie
}

// Calcule le prix du séjour en appliquant la réduction
function calculerPrixSejour(prixNuit, nbNuits, typeClient) {
  const prixBrut = prixNuit * nbNuits;
  let reduction = 0;

  if (typeClient === "fidele") reduction = 0.10; // 10%
  if (typeClient === "vip") reduction = 0.20;    // 20%

  return prixBrut * (1 - reduction);
}

// Vérifie si un numéro de chambre n'est pas déjà réservé
function verifierDisponibilite(numeroChambre, reservations) {
  // .every() renvoie true si TOUTES les réservations existantes concernent une AUTRE chambre
  return reservations.every(res => res.chambre.numero !== numeroChambre);
}

// Crée et retourne l'objet réservation complet
function creerReservation(nom, chambre, arrivee, depart, typeClient, prixNuit) {
  const nbNuits = calculerNuits(arrivee, depart);
  const total = calculerPrixSejour(prixNuit, nbNuits, typeClient);

  return {
    nom: nom,
    chambre: chambre,
    arrivee: arrivee,
    depart: depart,
    typeClient: typeClient,
    prixNuit: prixNuit,
    nbNuits: nbNuits,
    total: total
  };
}

// Affiche le récapitulatif formaté dans la console
function afficherReservation(reservation) {
  let labelStatut = "Standard";
  if (reservation.typeClient === "fidele") labelStatut = "Client fidèle (-10%)";
  if (reservation.typeClient === "vip") labelStatut = "Client VIP (-20%)";

  console.log("===== Confirmation de Réservation =====");
  console.log(`Client  : ${reservation.nom}`);
  console.log(`Chambre : ${reservation.chambre.numero} (${reservation.chambre.type})`);
  console.log(`Arrivée : ${reservation.arrivee}`);
  console.log(`Départ  : ${reservation.depart}`);
  console.log(`Durée   : ${reservation.nbNuits} nuits`);
  console.log(`Tarif   : ${reservation.prixNuit} DH/nuit`);
  console.log(`Statut  : ${labelStatut}`);
  console.log("---------------------------------------");
  console.log(`Total   : ${reservation.total.toFixed(2)} DH`);
  console.log("=======================================");
}


// =========================================================================
// 2. SIMULATION ET TESTS (Pour obtenir la sortie demandée)
// =========================================================================

// Simulation de la base de données de l'hôtel
let chambre204 = { numero: 204, type: "Vue mer" };
let reservationsExistantes = [
  { chambre: { numero: 101, type: "Standard" }, arrivee: "10/07/2025", depart: "15/07/2025" }
];

// Vérification de la disponibilité avant création
if (verifierDisponibilite(chambre204.numero, reservationsExistantes)) {
  
  // Génération de la réservation
  const maReservation = creerReservation(
    "M. Benali", 
    chambre204, 
    "15/07/2025", 
    "20/07/2025", 
    "fidele", 
    450
  );

  // Affichage du résultat final
  afficherReservation(maReservation);
  
} else {
  console.log("Désolé, cette chambre est déjà occupée sur ces dates.");
}