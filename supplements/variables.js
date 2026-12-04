window.SUPP = window.SUPP || {};
window.SUPP["variables"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "Stock", mode: "aucun", appels: ["stock"],
    enonce: `Créer la variable <code>stock</code> contenant 36.`,
    sol: `stock = 36` },
  { e: 1, titre: "Prénom", mode: "texte", appels: ["prenom"],
    enonce: `Créer la variable <code>prenom</code> contenant le texte <code>Emma</code>, puis l'afficher.`,
    sol: `prenom = "Emma"
print(prenom)` },
  { e: 1, titre: "Deux variables", mode: "aucun", appels: ["prix", "quantite"],
    enonce: `Créer la variable <code>prix</code> contenant 18 et la variable <code>quantite</code> contenant 4.`,
    sol: `prix = 18
quantite = 4` },
  { e: 1, titre: "Somme", mode: "aucun", appels: ["a", "b", "somme"], req: ["+"],
    enonce: `Créer <code>a</code> valant 14 et <code>b</code> valant 29, puis la variable <code>somme</code> égale à <code>a + b</code>.`,
    sol: `a = 14
b = 29
somme = a + b` },
  { e: 1, titre: "Nombre à virgule", mode: "aucun", appels: ["taille"],
    enonce: `Créer la variable <code>taille</code> contenant 1,68.`,
    sol: `taille = 1.68` },
  { e: 1, titre: "Booléen", mode: "aucun", appels: ["ouvert"],
    enonce: `Créer la variable <code>ouvert</code> contenant le booléen <code>True</code>.`,
    sol: `ouvert = True` },
  { e: 1, titre: "Mise à jour", mode: "aucun", appels: ["stock"], req: ["-"],
    enonce: `Créer <code>stock</code> valant 50. Sur une deuxième ligne, retirer 8 à <code>stock</code>.`,
    sol: `stock = 50
stock = stock - 8` },
  { e: 1, titre: "Total de deux soins", appels: ["total"], req: ["+"],
    enonce: `Créer <code>soin1</code> valant 22 et <code>soin2</code> valant 17, puis <code>total</code> égal à leur somme. Afficher <code>total</code>.`,
    sol: `soin1 = 22
soin2 = 17
total = soin1 + soin2
print(total)` },
  { e: 1, titre: "Type", mode: "texte", appels: ["age"], req: [[/type\s*\(/, "Utiliser type( )."]],
    enonce: `Créer la variable <code>age</code> contenant 17, puis afficher son type avec <code>type( )</code>.`,
    sol: `age = 17
print(type(age))` },
  { e: 1, titre: "Double", mode: "aucun", appels: ["prix", "double"], req: [[/double\s*=.*prix/, "Calculer double à partir de prix."]],
    enonce: `Créer <code>prix</code> valant 23, puis <code>double</code> égal à deux fois <code>prix</code>.`,
    sol: `prix = 23
double = 2 * prix` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "Prix TTC", mode: "aucun", appels: ["prix_ht", "tva", "prix_ttc"],
    enonce: `Créer <code>prix_ht</code> valant 55, puis <code>tva</code> égale à 20 % de <code>prix_ht</code>, puis <code>prix_ttc</code> égal à la somme des deux.`,
    sol: `prix_ht = 55
tva = prix_ht * 20 / 100
prix_ttc = prix_ht + tva` },
  { e: 2, titre: "Recette", appels: ["recette"], req: ["*"],
    enonce: `Un salon réalise 14 coupes à 31,50 €. Créer <code>nombre</code> et <code>prix</code>, puis <code>recette</code> égale à leur produit. Afficher <code>recette</code>.`,
    sol: `nombre = 14
prix = 31.5
recette = nombre * prix
print(recette)` },
  { e: 2, titre: "Rendu", mode: "aucun", appels: ["rendu"], req: ["-"],
    enonce: `Créer <code>paye</code> valant 50 et <code>prix</code> valant 37,5, puis <code>rendu</code>, la monnaie à rendre.`,
    sol: `paye = 50
prix = 37.5
rendu = paye - prix` },
  { e: 2, titre: "Moyenne", mode: "aucun", appels: ["moyenne"], req: ["/"],
    enonce: `Créer <code>n1</code>, <code>n2</code> et <code>n3</code> valant 12, 15 et 9, puis <code>moyenne</code>, la moyenne des trois notes.`,
    sol: `n1 = 12
n2 = 15
n3 = 9
moyenne = (n1 + n2 + n3) / 3` },
  { e: 2, titre: "Remise", mode: "aucun", appels: ["remise", "prix_final"],
    enonce: `Créer <code>prix</code> valant 64, puis <code>remise</code> égale à 25 % de <code>prix</code>, puis <code>prix_final</code>, le prix après remise.`,
    sol: `prix = 64
remise = prix * 25 / 100
prix_final = prix - remise` },
  { e: 2, titre: "Durée totale", mode: "aucun", appels: ["duree"], req: ["+"],
    enonce: `Un rendez-vous comprend un shampoing de 10 min, une coupe de 35 min et un brushing de 25 min. Créer <code>shampoing</code>, <code>coupe</code> et <code>brushing</code>, puis <code>duree</code>, la durée totale.`,
    sol: `shampoing = 10
coupe = 35
brushing = 25
duree = shampoing + coupe + brushing` },
  { e: 2, titre: "Compteur", mode: "aucun", appels: ["clientes"],
    req: [[/clientes\s*=\s*clientes\s*\+\s*1|clientes\s*\+=\s*1/, "Écrire clientes = clientes + 1."]],
    enonce: `Créer <code>clientes</code> valant 0. Lui ajouter ensuite 1, trois fois de suite, avec trois instructions.`,
    sol: `clientes = 0
clientes = clientes + 1
clientes = clientes + 1
clientes = clientes + 1` },
  { e: 2, titre: "Phrase", mode: "texte", appels: ["prenom", "age"],
    req: [[/print\s*\(.*prenom.*age/, "Utiliser les variables prenom et age dans print( )."]],
    enonce: `Créer <code>prenom</code> contenant <code>Inès</code> et <code>age</code> contenant 18. Afficher <code>Inès a 18 ans</code> en utilisant les deux variables.`,
    sol: `prenom = "Inès"
age = 18
print(prenom, "a", age, "ans")` },
  { e: 2, titre: "Prix au litre", mode: "aucun", appels: ["prix_litre"],
    enonce: `Un flacon de 250 mL coûte 9 €. Créer <code>prix</code> et <code>volume</code> (en mL), puis <code>prix_litre</code>, le prix d'un litre.`,
    sol: `prix = 9
volume = 250
prix_litre = prix / volume * 1000` },
  { e: 2, titre: "Stock après livraison", appels: ["stock"], req: ["-", "+"],
    enonce: `Créer <code>stock</code> valant 18. Retirer 7 (ventes), puis ajouter 24 (livraison), en deux instructions. Afficher <code>stock</code>.`,
    sol: `stock = 18
stock = stock - 7
stock = stock + 24
print(stock)` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Échange", mode: "aucun", appels: ["a", "b"],
    req: [[/c\s*=\s*[ab]\b/, "Garder une valeur dans la variable c."]],
    depart: `a = 5
b = 9
# Échanger les valeurs de a et de b
`,
    enonce: `Échanger les valeurs de <code>a</code> et de <code>b</code> en passant par une troisième variable <code>c</code>, sans réécrire 5 ni 9.`,
    sol: `a = 5
b = 9
c = a
a = b
b = c` },
  { e: 3, titre: "Augmentation", mode: "aucun", appels: ["nouveau"],
    enonce: `Créer <code>salaire</code> valant 1450. L'augmenter de 3 % et ranger le résultat dans <code>nouveau</code>.`,
    sol: `salaire = 1450
nouveau = salaire + salaire * 3 / 100` },
  { e: 3, titre: "Pourcentage de remise", mode: "aucun", appels: ["pourcentage"],
    enonce: `Un soin passe de 80 € à 60 €. Créer <code>ancien</code> et <code>nouveau</code>, puis <code>pourcentage</code>, le pourcentage de remise.`,
    sol: `ancien = 80
nouveau = 60
pourcentage = (ancien - nouveau) / ancien * 100` },
  { e: 3, titre: "Heures et minutes", mode: "aucun", appels: ["heures", "minutes"], req: ["//", "%"],
    enonce: `<code>//</code> donne le quotient entier d'une division et <code>%</code> son reste. Créer <code>duree</code> valant 135 (en minutes), puis <code>heures</code> et <code>minutes</code>.`,
    sol: `duree = 135
heures = duree // 60
minutes = duree % 60` },
  { e: 3, titre: "Mélange", mode: "aucun", appels: ["colorant", "oxydant"],
    enonce: `Un mélange de 120 mL se prépare avec 1 dose de colorant pour 2 doses d'oxydant. Créer <code>total</code> valant 120, puis <code>colorant</code> et <code>oxydant</code>, en mL.`,
    sol: `total = 120
colorant = total / 3
oxydant = 2 * colorant` },
  { e: 3, titre: "Bénéfice", mode: "aucun", appels: ["benefice"],
    enonce: `Un institut achète un sérum 6,50 € et le revend 12 €. Créer <code>achat</code>, <code>vente</code> et <code>quantite</code> (25), puis <code>benefice</code>, le bénéfice total.`,
    sol: `achat = 6.5
vente = 12
quantite = 25
benefice = quantite * (vente - achat)` },
  { e: 3, titre: "Prix hors taxe", mode: "aucun", appels: ["prix_ht"], req: ["/"],
    enonce: `Pour retrouver le prix hors taxe, on divise le prix TTC par 1,2. Créer <code>prix_ttc</code> valant 54, puis <code>prix_ht</code>.`,
    sol: `prix_ttc = 54
prix_ht = prix_ttc / 1.2` },
  { e: 3, titre: "Double augmentation", appels: ["prix"],
    enonce: `Créer <code>prix</code> valant 100. L'augmenter de 10 %, puis encore de 10 %, en deux instructions. Afficher <code>prix</code>.`,
    sol: `prix = 100
prix = prix + prix * 10 / 100
prix = prix + prix * 10 / 100
print(prix)` },
  { e: 3, titre: "Arrondi", appels: ["total"], req: ["round"],
    enonce: `<code>round(x, 2)</code> arrondit <code>x</code> à 2 chiffres après la virgule. Créer <code>prix</code> valant 19,99, puis <code>total</code>, le prix de 3 articles arrondi au centime. Afficher <code>total</code>.`,
    sol: `prix = 19.99
total = round(3 * prix, 2)
print(total)` },
  { e: 3, titre: "Carte cadeau", appels: ["solde"], req: ["-"],
    enonce: `Une carte cadeau contient 100 €. Créer <code>solde</code> valant 100, puis retirer un soin à 34,50 € et un produit à 27,50 €, en deux instructions. Afficher <code>solde</code>.`,
    sol: `solde = 100
solde = solde - 34.5
solde = solde - 27.5
print(solde)` }
];
