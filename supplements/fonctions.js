window.SUPP = window.SUPP || {};
window.SUPP["fonctions"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "Triple", mode: "aucun", appels: ["triple(4)", "triple(0)", "triple(2.5)"],
    enonce: `Écrire la fonction <code>triple(n)</code> qui renvoie le triple de <code>n</code>.`,
    sol: `def triple(n):
    return 3 * n` },
  { e: 1, titre: "Carré", mode: "aucun", appels: ["carre(5)", "carre(-3)", "carre(1.5)"],
    enonce: `Écrire la fonction <code>carre(n)</code> qui renvoie le carré de <code>n</code>.`,
    sol: `def carre(n):
    return n * n` },
  { e: 1, titre: "Somme", mode: "aucun", appels: ["somme(3, 4)", "somme(10, -2)"],
    enonce: `Écrire la fonction <code>somme(a, b)</code> qui renvoie la somme de <code>a</code> et de <code>b</code>.`,
    sol: `def somme(a, b):
    return a + b` },
  { e: 1, titre: "Moitié", mode: "aucun", appels: ["moitie(10)", "moitie(7)"],
    enonce: `Écrire la fonction <code>moitie(n)</code> qui renvoie la moitié de <code>n</code>.`,
    sol: `def moitie(n):
    return n / 2` },
  { e: 1, titre: "Prix d'un lot", mode: "aucun", appels: ["prix_lot(6, 9)", "prix_lot(7.5, 4)"],
    enonce: `Écrire la fonction <code>prix_lot(prix, quantite)</code> qui renvoie le prix total du lot.`,
    sol: `def prix_lot(prix, quantite):
    return prix * quantite` },
  { e: 1, titre: "Périmètre", mode: "aucun", appels: ["perimetre(4, 3)", "perimetre(3.5, 2)"],
    enonce: `Écrire la fonction <code>perimetre(longueur, largeur)</code> qui renvoie le périmètre d'un rectangle.`,
    sol: `def perimetre(longueur, largeur):
    return 2 * (longueur + largeur)` },
  { e: 1, titre: "Aire", mode: "aucun", appels: ["aire(4, 3)", "aire(3.5, 2)"],
    enonce: `Écrire la fonction <code>aire(longueur, largeur)</code> qui renvoie l'aire d'un rectangle.`,
    sol: `def aire(longueur, largeur):
    return longueur * largeur` },
  { e: 1, titre: "En minutes", mode: "aucun", appels: ["en_minutes(2)", "en_minutes(1.5)"],
    enonce: `Écrire la fonction <code>en_minutes(heures)</code> qui renvoie la durée convertie en minutes.`,
    sol: `def en_minutes(heures):
    return heures * 60` },
  { e: 1, titre: "Monnaie", mode: "aucun", appels: ["monnaie(50, 37.5)", "monnaie(20, 20)"],
    enonce: `Écrire la fonction <code>monnaie(paye, prix)</code> qui renvoie la monnaie à rendre.`,
    sol: `def monnaie(paye, prix):
    return paye - prix` },
  { e: 1, titre: "Suivant", mode: "aucun", appels: ["suivant(9)", "suivant(-1)"],
    enonce: `Écrire la fonction <code>suivant(n)</code> qui renvoie l'entier qui suit <code>n</code>.`,
    sol: `def suivant(n):
    return n + 1` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "TVA", mode: "aucun", appels: ["tva(40)", "tva(65)"],
    enonce: `Écrire la fonction <code>tva(prix_ht)</code> qui renvoie le montant de la TVA, soit 20 % du prix.`,
    sol: `def tva(prix_ht):
    return prix_ht * 20 / 100` },
  { e: 2, titre: "Prix remisé", mode: "aucun", appels: ["prix_remise(80, 25)", "prix_remise(60, 10)", "prix_remise(45, 0)"],
    enonce: `Écrire la fonction <code>prix_remise(prix, pourcentage)</code> qui renvoie le prix après une remise donnée en pourcentage.`,
    sol: `def prix_remise(prix, pourcentage):
    return prix - prix * pourcentage / 100` },
  { e: 2, titre: "Moyenne de deux notes", mode: "aucun", appels: ["moyenne(12, 15)", "moyenne(8, 8)"],
    enonce: `Écrire la fonction <code>moyenne(a, b)</code> qui renvoie la moyenne de deux notes.`,
    sol: `def moyenne(a, b):
    return (a + b) / 2` },
  { e: 2, titre: "Majeure", mode: "aucun", appels: ["est_majeure(18)", "est_majeure(17)", "est_majeure(40)"],
    enonce: `Écrire la fonction <code>est_majeure(age)</code> qui renvoie <code>True</code> à partir de 18 ans et <code>False</code> sinon.`,
    sol: `def est_majeure(age):
    if age >= 18:
        return True
    else:
        return False` },
  { e: 2, titre: "Le plus grand", mode: "aucun", appels: ["plus_grand(4, 9)", "plus_grand(12, 5)", "plus_grand(6, 6)"],
    enonce: `Écrire la fonction <code>plus_grand(a, b)</code> qui renvoie le plus grand des deux nombres.`,
    sol: `def plus_grand(a, b):
    if a > b:
        return a
    else:
        return b` },
  { e: 2, titre: "Frais de port", mode: "aucun", appels: ["frais_port(40)", "frais_port(39)", "frais_port(100)"],
    enonce: `Écrire la fonction <code>frais_port(montant)</code> qui renvoie 0 à partir de 40 € d'achat et 5.9 sinon.`,
    sol: `def frais_port(montant):
    if montant >= 40:
        return 0
    else:
        return 5.9` },
  { e: 2, titre: "Durée", mode: "aucun", appels: ["duree(1, 30)", "duree(2, 45)", "duree(0, 20)"],
    enonce: `Écrire la fonction <code>duree(heures, minutes)</code> qui renvoie la durée totale en minutes.`,
    sol: `def duree(heures, minutes):
    return heures * 60 + minutes` },
  { e: 2, titre: "Pair", mode: "aucun", appels: ["est_pair(4)", "est_pair(7)", "est_pair(0)"], req: ["%"],
    enonce: `L'opérateur <code>%</code> donne le reste d'une division : un nombre <code>n</code> est pair si <code>n % 2 == 0</code>. Écrire la fonction <code>est_pair(n)</code> qui renvoie <code>True</code> si <code>n</code> est pair et <code>False</code> sinon.`,
    sol: `def est_pair(n):
    if n % 2 == 0:
        return True
    else:
        return False` },
  { e: 2, titre: "Bonjour", mode: "aucun", appels: [`bonjour("Lina")`, `bonjour("Emma")`],
    enonce: `Le signe <code>+</code> colle deux textes : <code>"Bon" + "jour"</code> donne <code>"Bonjour"</code>. Écrire la fonction <code>bonjour(prenom)</code> qui renvoie le texte <code>Bonjour</code>, un espace, puis le prénom.`,
    sol: `def bonjour(prenom):
    return "Bonjour " + prenom` },
  { e: 2, titre: "Total TTC", mode: "aucun", appels: ["total_ttc(10, 3)", "total_ttc(25, 2)"],
    enonce: `Écrire la fonction <code>total_ttc(prix_ht, quantite)</code> qui renvoie le prix TTC de plusieurs articles identiques. Le prix TTC s'obtient en multipliant le prix hors taxe par 1,2.`,
    sol: `def total_ttc(prix_ht, quantite):
    return prix_ht * quantite * 1.2` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Facture", mode: "aucun", appels: ["prix_ttc(50)", "facture(50, 3)", "facture(10, 10)"],
    req: [[/def\s+facture[\s\S]*prix_ttc\s*\(/, "La fonction facture doit appeler prix_ttc."]],
    enonce: `Écrire la fonction <code>prix_ttc(prix_ht)</code> qui renvoie le prix multiplié par 1,2. Écrire ensuite la fonction <code>facture(prix_ht, quantite)</code> qui renvoie le total TTC en appelant <code>prix_ttc</code>.`,
    sol: `def prix_ttc(prix_ht):
    return prix_ht * 1.2

def facture(prix_ht, quantite):
    return prix_ttc(prix_ht) * quantite` },
  { e: 3, titre: "Mention", mode: "aucun", appels: ["mention(16)", "mention(14.5)", "mention(12)", "mention(9)"],
    enonce: `Écrire la fonction <code>mention(moyenne)</code> qui renvoie le texte <code>Très bien</code> à partir de 16, <code>Bien</code> à partir de 14, <code>Assez bien</code> à partir de 12 et <code>Sans mention</code> sinon.`,
    sol: `def mention(moyenne):
    if moyenne >= 16:
        return "Très bien"
    elif moyenne >= 14:
        return "Bien"
    elif moyenne >= 12:
        return "Assez bien"
    else:
        return "Sans mention"` },
  { e: 3, titre: "Somme des entiers", mode: "aucun", appels: ["somme_entiers(10)", "somme_entiers(100)", "somme_entiers(1)"],
    req: [[/\b(for|while)\b/, "Utiliser une boucle."]],
    enonce: `Écrire la fonction <code>somme_entiers(n)</code> qui renvoie la somme des entiers de 1 à <code>n</code>, calculée avec une boucle.`,
    sol: `def somme_entiers(n):
    total = 0
    for i in range(1, n + 1):
        total = total + i
    return total` },
  { e: 3, titre: "Puissance", mode: "aucun", appels: ["puissance(2, 10)", "puissance(5, 3)", "puissance(7, 1)"],
    req: [[/\b(for|while)\b/, "Utiliser une boucle."]],
    enonce: `Écrire la fonction <code>puissance(a, n)</code> qui renvoie <code>a</code> puissance <code>n</code>, calculé avec une boucle et sans l'opérateur <code>**</code>.`,
    sol: `def puissance(a, n):
    resultat = 1
    for i in range(n):
        resultat = resultat * a
    return resultat` },
  { e: 3, titre: "Années", mode: "aucun", appels: ["annees(150, 300)", "annees(100, 120)", "annees(200, 100)"],
    enonce: `Le nombre de clientes d'un salon augmente de 10 % par an. Écrire la fonction <code>annees(depart, objectif)</code> qui renvoie le nombre d'années nécessaires pour que le nombre de clientes, parti de <code>depart</code>, dépasse <code>objectif</code>.`,
    sol: `def annees(depart, objectif):
    clientes = depart
    n = 0
    while clientes <= objectif:
        clientes = clientes * 1.1
        n = n + 1
    return n` },
  { e: 3, titre: "Conversion", mode: "aucun", appels: ["conversion(135)", "conversion(60)", "conversion(45)"], req: ["//", "%"],
    enonce: `Une fonction peut renvoyer deux valeurs séparées par une virgule : <code>return a, b</code>. <code>//</code> donne le quotient entier d'une division et <code>%</code> son reste. Écrire la fonction <code>conversion(minutes)</code> qui renvoie le nombre d'heures, puis le nombre de minutes restantes.`,
    sol: `def conversion(minutes):
    return minutes // 60, minutes % 60` },
  { e: 3, titre: "Remise de fidélité", mode: "aucun",
    appels: ["remise_fidelite(80, 12)", "remise_fidelite(80, 5)", "remise_fidelite(80, 2)", "remise_fidelite(60, 10)"],
    enonce: `Écrire la fonction <code>remise_fidelite(montant, visites)</code> qui renvoie le montant à payer : remise de 10 % à partir de 10 visites, de 5 % à partir de 5 visites, aucune remise sinon.`,
    sol: `def remise_fidelite(montant, visites):
    if visites >= 10:
        return montant - montant * 10 / 100
    elif visites >= 5:
        return montant - montant * 5 / 100
    else:
        return montant` },
  { e: 3, titre: "Maximum de trois", mode: "aucun", appels: ["maximum(3, 9, 5)", "maximum(9, 3, 5)", "maximum(3, 5, 9)", "maximum(7, 7, 2)"],
    enonce: `Écrire la fonction <code>maximum(a, b, c)</code> qui renvoie le plus grand des trois nombres.`,
    sol: `def maximum(a, b, c):
    grand = a
    if b > grand:
        grand = b
    if c > grand:
        grand = c
    return grand` },
  { e: 3, titre: "Multiples", mode: "aucun", appels: ["nb_multiples(3, 30)", "nb_multiples(7, 50)", "nb_multiples(10, 5)"],
    enonce: `L'opérateur <code>%</code> donne le reste d'une division : <code>k</code> est un multiple de <code>n</code> si <code>k % n == 0</code>. Écrire la fonction <code>nb_multiples(n, limite)</code> qui renvoie le nombre de multiples de <code>n</code> compris entre 1 et <code>limite</code>.`,
    sol: `def nb_multiples(n, limite):
    compteur = 0
    for k in range(1, limite + 1):
        if k % n == 0:
            compteur = compteur + 1
    return compteur` },
  { e: 3, titre: "Salaire", mode: "aucun", appels: ["salaire(35, 12)", "salaire(39, 12)", "salaire(30, 10)"],
    enonce: `Écrire la fonction <code>salaire(heures, taux)</code> qui renvoie le salaire de la semaine. Jusqu'à 35 h, chaque heure est payée au taux normal. Au-delà, chaque heure supplémentaire est payée 25 % de plus.`,
    sol: `def salaire(heures, taux):
    if heures <= 35:
        return heures * taux
    else:
        return 35 * taux + (heures - 35) * taux * 1.25` }
];
