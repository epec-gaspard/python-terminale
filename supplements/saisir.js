window.SUPP = window.SUPP || {};
window.SUPP["saisir"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "Écho", mode: "texte", saisies: [["bonjour"], ["Python"]],
    enonce: `Demander un mot, puis l'afficher.`,
    sol: `mot = input("Mot : ")
print(mot)` },
  { e: 1, titre: "Ville", mode: "texte", saisies: [["Metz"], ["Nancy"]],
    enonce: `Demander une ville, puis afficher <code>Ville :</code> suivi de la ville saisie.`,
    sol: `ville = input("Ville : ")
print("Ville :", ville)` },
  { e: 1, titre: "Double", saisies: [["7"], ["15"], ["0"]],
    enonce: `Demander un nombre entier, puis afficher son double.`,
    sol: `n = int(input("Nombre : "))
print(2 * n)` },
  { e: 1, titre: "Suivant", saisies: [["9"], ["99"]],
    enonce: `Demander un nombre entier, puis afficher le nombre suivant.`,
    sol: `n = int(input("Nombre : "))
print(n + 1)` },
  { e: 1, titre: "Somme", saisies: [["12", "30"], ["5", "8"]],
    enonce: `Demander deux nombres entiers, puis afficher leur somme.`,
    sol: `a = int(input("Premier nombre : "))
b = int(input("Second nombre : "))
print(a + b)` },
  { e: 1, titre: "Trois articles", saisies: [["8.5"], ["12"]],
    enonce: `Demander le prix d'un article (nombre à virgule), puis afficher le prix de 3 articles.`,
    sol: `prix = float(input("Prix : "))
print(3 * prix)` },
  { e: 1, titre: "Année de naissance", saisies: [["2008"], ["2010"]],
    enonce: `Demander une année de naissance, puis afficher l'âge atteint en 2030.`,
    sol: `annee = int(input("Année de naissance : "))
print(2030 - annee)` },
  { e: 1, titre: "Moitié", saisies: [["50"], ["7"]],
    enonce: `Demander un nombre, puis afficher sa moitié.`,
    sol: `n = float(input("Nombre : "))
print(n / 2)` },
  { e: 1, titre: "Bonjour madame", mode: "texte", saisies: [["Martin"], ["Durand"]],
    enonce: `Demander un nom, puis afficher <code>Bonjour madame</code> suivi du nom saisi.`,
    sol: `nom = input("Nom : ")
print("Bonjour madame", nom)` },
  { e: 1, titre: "Montant", saisies: [["12.5", "4"], ["20", "3"]],
    enonce: `Demander un prix (nombre à virgule), puis une quantité (entier). Afficher le montant total.`,
    sol: `prix = float(input("Prix : "))
quantite = int(input("Quantité : "))
print(prix * quantite)` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "Rendu de monnaie", saisies: [["37.5", "50"], ["18", "20"]],
    enonce: `Demander le prix à payer, puis la somme donnée par la cliente. Afficher la monnaie à rendre.`,
    sol: `prix = float(input("Prix : "))
paye = float(input("Somme donnée : "))
print(paye - prix)` },
  { e: 2, titre: "Moyenne de deux notes", saisies: [["12", "15"], ["8", "13"]],
    enonce: `Demander deux notes, puis afficher leur moyenne.`,
    sol: `n1 = float(input("Première note : "))
n2 = float(input("Seconde note : "))
print((n1 + n2) / 2)` },
  { e: 2, titre: "TVA seule", saisies: [["40"], ["65"]],
    enonce: `Demander un prix hors taxe, puis afficher le montant de la TVA (20 % du prix).`,
    sol: `prix = float(input("Prix hors taxe : "))
print(prix * 20 / 100)` },
  { e: 2, titre: "Pourboire partagé", saisies: [["84", "3"], ["50", "4"]],
    enonce: `Demander le montant des pourboires, puis le nombre de personnes. Afficher la part de chacune.`,
    sol: `montant = float(input("Pourboires : "))
personnes = int(input("Nombre de personnes : "))
print(montant / personnes)` },
  { e: 2, titre: "Durée en minutes", saisies: [["1", "30"], ["2", "45"]],
    enonce: `Demander un nombre d'heures, puis un nombre de minutes (entiers). Afficher la durée totale en minutes.`,
    sol: `heures = int(input("Heures : "))
minutes = int(input("Minutes : "))
print(heures * 60 + minutes)` },
  { e: 2, titre: "Périmètre", saisies: [["4", "3"], ["3.5", "2"]],
    enonce: `Demander la longueur, puis la largeur d'une cabine rectangulaire. Afficher son périmètre.`,
    sol: `longueur = float(input("Longueur : "))
largeur = float(input("Largeur : "))
print(2 * (longueur + largeur))` },
  { e: 2, titre: "Prix au litre", saisies: [["9", "250"], ["12", "500"]],
    enonce: `Demander le prix d'un flacon, puis son volume en mL. Afficher le prix d'un litre.`,
    sol: `prix = float(input("Prix : "))
volume = float(input("Volume en mL : "))
print(prix / volume * 1000)` },
  { e: 2, titre: "Présentation", mode: "texte", saisies: [["Lina", "18"], ["Sarah", "17"]],
    enonce: `Demander un prénom, puis un âge. Afficher une phrase de la forme <code>Lina a 18 ans</code>.`,
    sol: `prenom = input("Prénom : ")
age = input("Âge : ")
print(prenom, "a", age, "ans")` },
  { e: 2, titre: "Stock restant", saisies: [["40", "12"], ["18", "18"]],
    enonce: `Demander le stock de départ, puis le nombre de ventes (entiers). Afficher le stock restant.`,
    sol: `stock = int(input("Stock : "))
ventes = int(input("Ventes : "))
print(stock - ventes)` },
  { e: 2, titre: "Aire du carré", saisies: [["5"], ["2.5"]],
    enonce: `Demander le côté d'un carré, puis afficher son aire.`,
    sol: `cote = float(input("Côté : "))
print(cote * cote)` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Prix soldé", saisies: [["80", "25"], ["60", "10"]],
    enonce: `Demander un prix, puis un pourcentage de remise. Afficher l'économie réalisée sur une première ligne, puis le prix soldé sur une deuxième.`,
    sol: `prix = float(input("Prix : "))
pourcentage = float(input("Remise en % : "))
economie = prix * pourcentage / 100
print(economie)
print(prix - economie)` },
  { e: 3, titre: "Moyenne de trois notes", saisies: [["12", "15", "9"], ["10", "11", "15"]],
    enonce: `Demander trois notes, puis afficher leur moyenne.`,
    sol: `n1 = float(input("Note 1 : "))
n2 = float(input("Note 2 : "))
n3 = float(input("Note 3 : "))
print((n1 + n2 + n3) / 3)` },
  { e: 3, titre: "Heures et minutes", saisies: [["135"], ["60"], ["455"]], req: ["//", "%"],
    enonce: `<code>//</code> donne le quotient entier d'une division et <code>%</code> son reste. Demander une durée en minutes (entier). Afficher le nombre d'heures, puis le nombre de minutes restantes.`,
    sol: `duree = int(input("Durée en minutes : "))
print(duree // 60)
print(duree % 60)` },
  { e: 3, titre: "Mélange", saisies: [["40"], ["60"]],
    enonce: `Un mélange se prépare avec 1 dose de colorant pour 1,5 dose d'oxydant. Demander la quantité de colorant en mL. Afficher la quantité d'oxydant, puis la quantité totale.`,
    sol: `colorant = float(input("Colorant en mL : "))
oxydant = colorant * 1.5
print(oxydant)
print(colorant + oxydant)` },
  { e: 3, titre: "Prix hors taxe", saisies: [["60"], ["120"]], req: ["/"],
    enonce: `Pour retrouver le prix hors taxe, on divise le prix TTC par 1,2. Demander un prix TTC, puis afficher le prix hors taxe.`,
    sol: `prix_ttc = float(input("Prix TTC : "))
print(prix_ttc / 1.2)` },
  { e: 3, titre: "Billets de 10", saisies: [["47"], ["80"], ["9"]], req: ["//", "%"],
    enonce: `<code>//</code> donne le quotient entier d'une division et <code>%</code> son reste. Demander un montant entier en euros. Afficher le nombre de billets de 10 € contenus dans ce montant, puis le reste en euros.`,
    sol: `montant = int(input("Montant : "))
print(montant // 10)
print(montant % 10)` },
  { e: 3, titre: "Clientes fidèles", saisies: [["30", "120"], ["45", "60"]],
    enonce: `Demander le nombre de clientes fidèles, puis le nombre total de clientes. Afficher le pourcentage de clientes fidèles.`,
    sol: `fideles = int(input("Clientes fidèles : "))
total = int(input("Total des clientes : "))
print(fideles / total * 100)` },
  { e: 3, titre: "Pourcentage d'augmentation", saisies: [["40", "50"], ["50", "60"]],
    enonce: `Demander l'ancien prix, puis le nouveau prix. Afficher le pourcentage d'augmentation.`,
    sol: `ancien = float(input("Ancien prix : "))
nouveau = float(input("Nouveau prix : "))
print((nouveau - ancien) / ancien * 100)` },
  { e: 3, titre: "Arrondi", saisies: [["19.99"], ["7.45"]], req: ["round"],
    enonce: `<code>round(x, 2)</code> arrondit <code>x</code> à 2 chiffres après la virgule. Demander un prix hors taxe, puis afficher le prix TTC (prix multiplié par 1,2) arrondi au centime.`,
    sol: `prix = float(input("Prix hors taxe : "))
print(round(prix * 1.2, 2))` },
  { e: 3, titre: "Consommation", saisies: [["35"], ["40"], ["60"]], req: ["//", "%"],
    enonce: `<code>//</code> donne le quotient entier d'une division et <code>%</code> son reste. Un flacon contient 500 mL. Demander la quantité utilisée par soin, en mL (entier). Afficher le nombre de soins complets possibles, puis la quantité restante.`,
    sol: `dose = int(input("Quantité par soin : "))
print(500 // dose)
print(500 % dose)` }
];
