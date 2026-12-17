/* ═══════════════════════════════════════════════════════════
   KATA JS 7 — L'inventaire de La Remise
   ───────────────────────────────────────────────────────────
   Écris le corps des fonctions ci-dessous, dans l'ordre.
   Lance `npm test` pour voir où tu en es.
   Ne modifie ni donnees.js, ni kata.test.js.
   ═══════════════════════════════════════════════════════════ */

import { objets } from "./donnees.js";

// ─── 1 ─── Renvoie un tableau contenant seulement les libellés des objets.
export function listerLibelles(objets) {
  return objets.map((objet) => objet.libelle);
}

// ─── 2 ─── Renvoie les objets dont le statut correspond à celui demandé.
export function filtrerParStatut(objets, statut) {
  return objets.filter((objet) => {
    if (objet.statut === statut) {
      return objet;
    }
  });
}

// ─── 3 ─── Renvoie l'objet qui porte cet id.
//           S'il n'existe pas, renvoie null.
export function trouverParId(objets, id) {
  const objetTrouve = objets.find((objet) => objet.id === id);
  if (objetTrouve !== undefined) {
    return objetTrouve;
  } else {
    return null;
  }
}

trouverParId(objets, 4);

// ─── 4 ─── Renvoie le poids total de tous les objets, arrondi à une décimale.
export function poidsTotal(objets) {
  if (objets.length === 0) {
    return 0;
  } else {
    const poidsTotal = objets.reduce(
      (sommePoids, poidsObjet) => sommePoids + poidsObjet.poidsKg,
      0,
    );
    return Math.floor(poidsTotal * 10) / 10;
  }
}

// ─── BONUS A ─── Renvoie un objet qui compte les objets par statut.
//                 Forme attendue : { en_rayon: 3, vendu: 3, ... }
export function compterParStatut(objets) {
  const result = objets.reduce(
    (acc, obj) => {
      if (acc[obj.statut]) {
        acc[obj.statut] = acc[obj.statut] + 1;
      } else {
        acc[obj.statut] = 1;
      }
      return acc;
    },

    {},
  );
  return result;
}

// ─── BONUS B ─── Renvoie les objets triés du plus cher au moins cher,
//                 SANS modifier le tableau d'origine.
export function trierParPrix(objets) {
  const objetsTriés = [...objets];
  objetsTriés.sort((a, b) => b.prix - a.prix);
  return objetsTriés;
}
