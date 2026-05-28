const readline = require('readline-sync');

// =========================================================================
// 1. LE SIMULATEUR DE CAISSE (FONCTION AVEC CLOSURE ET PANIER PRIVÉ)
// =========================================================================
function creerCaisse(catalogue) {
  // Variable PRIVÉE : Impossible d'y accéder directement hors de cette fonction
  let panier = [];
  let promotionActive = { type: 'aucun', valeur: 0 };

  // Méthodes internes / Utilitaires (Arrow functions)
  const calculerSousTotal = () => panier.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
  
  const calculerRemise = (sousTotal) => {
    if (promotionActive.type === 'pourcentage') {
      return sousTotal * (promotionActive.valeur / 100);
    } else if (promotionActive.type === 'montantFixe') {
      return Math.min(promotionActive.valeur, sousTotal); // La remise ne peut pas dépasser le sous-total
    }
    return 0;
  };

  // Retourne l'objet public contenant les fonctionnalités de la caisse
  return {
    scanner: function(code, quantite = 1) {
      const produit = catalogue.find(p => p.code === code);
      if (!produit) {
        console.log(`❌ Erreur : Le code "${code}" n'existe pas dans le catalogue.`);
        return false;
      }

      // Vérifier si le produit est déjà dans le panier
      const produitExiste = panier.find(item => item.code === code);
      if (produitExiste) {
        produitExiste.quantite += quantite;
      } else {
        panier.push({ ...produit, quantite });
      }
      console.log(`🛒 Ajouté : ${produit.nom} (x${quantite})`);
      return true;
    },

    appliquerPromotion: function(type, valeur) {
      if (type === 'pourcentage' || type === 'montantFixe') {
        promotionActive = { type, valeur };
        console.log(`🎯 Promotion enregistrée : ${valeur} (${type === 'pourcentage' ? '%' : 'DH'})`);
      } else {
        console.log("❌ Type de promotion invalide.");
      }
    },

    calculerTotal: function() {
      const sousTotal = calculerSousTotal();
      return sousTotal - calculerRemise(sousTotal);
    },

    encaisser: function(montantDonne) {
      const total = this.calculerTotal();
      const calculerMonnaie = () => montantDonne - total;

      if (montantDonne < total) {
        console.log(`❌ Montant insuffisant. Il manque ${(total - montantDonne).toFixed(2)} DH.`);
        return { succes: false, monnaie: 0 };
      }
      return { succes: true, monnaie: calculerMonnaie() };
    },

    afficherTicket: function(montantRecu = 0, monnaieRendue = 0) {
      const sousTotal = calculerSousTotal();
      const remise = calculerRemise(sousTotal);
      const total = sousTotal - remise;

      console.log("\n========== ÉPICERIE AL WAFA ==========");
      console.log("         Ticket de caisse");
      console.log("--------------------------------------");
      
      panier.forEach(item => {
        const totalArticle = (item.prix * item.quantite).toFixed(2);
        const ligneNom = `${item.nom.padEnd(18)} x${item.quantite}`;
        console.log(`${ligneNom.padEnd(26)} ${totalArticle.padStart(7)} DH`);
      });

      console.log("--------------------------------------");
      console.log(`Sous-total         :   ${sousTotal.toFixed(2).padStart(9)} DH`);
      
      if (remise > 0) {
        const labelPromo = promotionActive.type === 'pourcentage' ? `Promo (${promotionActive.valeur}%)` : 'Promo Fixe';
        console.log(`${labelPromo.padEnd(19)}:  -${remise.toFixed(2).padStart(9)} DH`);
      }

      console.log("--------------------------------------");
      console.log(`TOTAL              :   ${total.toFixed(2).padStart(9)} DH`);
      console.log("--------------------------------------");
      console.log(`Montant reçu       :   ${montantRecu.toFixed(2).padStart(9)} DH`);
      console.log(`Monnaie rendue     :   ${monnaieRendue.toFixed(2).padStart(9)} DH`);
      console.log("======================================");
      console.log("     Merci pour votre visite !");
      console.log("======================================\n");
    },
    
    // Pour réinitialiser le panier après l'encaissement d'une session
    reinitialiser: function() {
      panier = [];
      promotionActive = { type: 'aucun', valeur: 0 };
    }
  };
}

// =========================================================================
// 2. CATALOGUE DE RÉFÉRENCE & MENU INTERACTIF
// =========================================================================

const catalogueEpicerie = [
  { code: '101', nom: 'Lait demi-écrémé', prix: 9.00 },
  { code: '102', nom: 'Pain de mie',      prix: 12.50 },
  { code: '103', nom: 'Yaourt nature',    prix: 5.50 },
  { code: '104', nom: 'Jus d\'orange',    prix: 15.00 },
  { code: '105', nom: 'Café moulu',       prix: 35.00 }
];

const maCaisse = creerCaisse(catalogueEpicerie);
let sessionActive = true;

console.log("--- Initialisation de la caisse ---");

while (sessionActive) {
  console.log("\n--- MENU CAISSE ENREGISTREUSE ---");
  console.log("1. Scanner un article");
  console.log("2. Appliquer une promotion");
  console.log("3. Encaisser & Imprimer le ticket");
  console.log("4. Quitter le logiciel");
  
  const choix = readline.question("> ");

  switch (choix) {
    case '1':
      console.log("\n--- Catalogue disponible : ---");
      catalogueEpicerie.forEach(p => console.log(` Code: ${p.code} | ${p.nom.padEnd(18)} | ${p.prix.toFixed(2)} DH`));
      
      const code = readline.question("\nEntrez le code barre de l'article : ");
      const qteInput = readline.question("Quantité (par défaut 1) : ");
      const qte = qteInput.trim() === "" ? 1 : parseInt(qteInput);

      if (isNaN(qte) || qte <= 0) {
        console.log("❌ Quantité invalide.");
      } else {
        maCaisse.scanner(code, qte);
      }
      break;

    case '2':
      console.log("\n--- Choisir le type de promotion ---");
      console.log("1. Pourcentage (%)");
      console.log("2. Montant fixe (DH)");
      const typePromo = readline.question("> ");
      
      if (typePromo === '1') {
        const val = parseFloat(readline.question("Entrez la valeur du pourcentage : "));
        if (!isNaN(val) && val > 0) maCaisse.appliquerPromotion('pourcentage', val);
      } else if (typePromo === '2') {
        const val = parseFloat(readline.question("Entrez le montant en DH de la réduction : "));
        if (!isNaN(val) && val > 0) maCaisse.appliquerPromotion('montantFixe', val);
      } else {
        console.log("❌ Option invalide.");
      }
      break;

    case '3':
      const totalA_Payer = maCaisse.calculerTotal();
      if (totalA_Payer === 0) {
        console.log("❌ Le panier est vide. Impossible d'encaisser.");
        break;
      }

      console.log(`\nTotal à payer : ${totalA_Payer.toFixed(2)} DH`);
      const cash = parseFloat(readline.question("Montant donné par le client (DH) : "));

      if (isNaN(cash)) {
        console.log("❌ Saisie de montant invalide.");
        break;
      }

      const resultatEncaissement = maCaisse.encaisser(cash);
      if (resultatEncaissement.succes) {
        // Impression du ticket avec la monnaie calculée
        maCaisse.afficherTicket(cash, resultatEncaissement.monnaie);
        // Remise à zéro pour le client suivant
        maCaisse.reinitialiser();
      }
      break;

    case '4':
      console.log("\nFermeture du système de caisse. À bientôt !");
      sessionActive = false;
      break;

    default:
      console.log("❌ Choix inconnu.");
  }
}