window.SUPP = window.SUPP || {};
window.SUPP["boucle-while"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "De 1 à 5", req: ["while"],
    enonce: `Afficher les entiers de 1 à 5 avec une boucle <code>while</code>.`,
    sol: `n = 1
while n <= 5:
    print(n)
    n = n + 1` },
  { e: 1, titre: "De 10 à 1", req: ["while"],
    enonce: `Afficher 10, 9, 8, et ainsi de suite jusqu'à 1, avec une boucle <code>while</code>.`,
    sol: `n = 10
while n >= 1:
    print(n)
    n = n - 1` },
  { e: 1, titre: "Puissances de 2", req: ["while"],
    enonce: `Partir de 1 et doubler tant que le nombre reste inférieur à 100. Afficher chaque nombre, en commençant par 1.`,
    sol: `n = 1
while n < 100:
    print(n)
    n = n * 2` },
  { e: 1, titre: "Vider le stock", req: ["while"],
    enonce: `Un stock contient 30 flacons. On en retire 7 à la fois tant qu'il en reste au moins 7. Afficher le stock après chaque retrait.`,
    sol: `stock = 30
while stock >= 7:
    stock = stock - 7
    print(stock)` },
  { e: 1, titre: "Dizaines", req: ["while"],
    enonce: `Afficher 10, 20, 30, et ainsi de suite jusqu'à 100, avec une boucle <code>while</code>.`,
    sol: `n = 10
while n <= 100:
    print(n)
    n = n + 10` },
  { e: 1, titre: "Attendre stop", mode: "texte", req: ["while"], saisies: [["stop"], ["oui", "non", "stop"], ["encore", "stop"]],
    enonce: `Demander un mot tant que la réponse n'est pas <code>stop</code>. Pour chaque mot différent de <code>stop</code>, afficher <code>Encore</code>. Après la boucle, afficher <code>Terminé</code>.`,
    sol: `mot = input("Mot : ")
while mot != "stop":
    print("Encore")
    mot = input("Mot : ")
print("Terminé")` },
  { e: 1, titre: "Dépasser 100", req: ["while"],
    enonce: `Partir de 0 et ajouter 15 tant que le total reste inférieur à 100. Afficher uniquement le total final.`,
    sol: `total = 0
while total < 100:
    total = total + 15
print(total)` },
  { e: 1, titre: "Nombre de tours", req: ["while"],
    enonce: `Un nombre vaut 1 et triple à chaque tour de boucle. Afficher uniquement le nombre de tours nécessaires pour dépasser 1000.`,
    sol: `n = 1
tours = 0
while n <= 1000:
    n = n * 3
    tours = tours + 1
print(tours)` },
  { e: 1, titre: "Nombres pairs", req: ["while"],
    enonce: `Afficher les nombres pairs de 2 à 20, avec une boucle <code>while</code>.`,
    sol: `n = 2
while n <= 20:
    print(n)
    n = n + 2` },
  { e: 1, titre: "Moitiés", req: ["while"],
    enonce: `Partir de 80 et diviser par 2 tant que le nombre est supérieur à 5. Afficher chaque résultat obtenu.`,
    sol: `n = 80
while n > 5:
    n = n / 2
    print(n)` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "Objectif 500 €", req: ["while"], saisies: [["45"], ["100"], ["250"], ["60"]],
    enonce: `Demander la somme mise de côté chaque mois (entier). Afficher uniquement le nombre de mois nécessaires pour atteindre 500 €.`,
    sol: `somme = int(input("Somme par mois : "))
total = 0
mois = 0
while total < 500:
    total = total + somme
    mois = mois + 1
print(mois)` },
  { e: 2, titre: "Seuil de clientes", req: ["while"],
    enonce: `Un salon compte 150 clientes. Ce nombre augmente de 10 % par an. Afficher uniquement le nombre d'années nécessaires pour dépasser 300 clientes.`,
    sol: `clientes = 150
annees = 0
while clientes <= 300:
    clientes = clientes * 1.1
    annees = annees + 1
print(annees)` },
  { e: 2, titre: "Saisie positive", req: ["while"], saisies: [["5"], ["-3", "-1", "8"], ["-2", "0"]],
    enonce: `Demander un nombre entier, et le redemander tant qu'il est négatif. Afficher ensuite le nombre accepté.`,
    sol: `n = int(input("Nombre : "))
while n < 0:
    n = int(input("Nombre : "))
print(n)` },
  { e: 2, titre: "Total jusqu'à 0", req: ["while"], saisies: [["12", "8.5", "0"], ["0"], ["20", "30", "50", "0"]],
    enonce: `Demander des prix un par un. La saisie s'arrête quand le prix vaut 0. Afficher uniquement le total.`,
    sol: `total = 0
prix = float(input("Prix : "))
while prix != 0:
    total = total + prix
    prix = float(input("Prix : "))
print(total)` },
  { e: 2, titre: "Compter les prénoms", req: ["while"], saisies: [["Lina", "Emma", "fin"], ["fin"], ["Anna", "Jade", "Rose", "Zoé", "fin"]],
    enonce: `Demander des prénoms un par un. La saisie s'arrête au mot <code>fin</code>. Afficher uniquement le nombre de prénoms saisis.`,
    sol: `compteur = 0
prenom = input("Prénom : ")
while prenom != "fin":
    compteur = compteur + 1
    prenom = input("Prénom : ")
print(compteur)` },
  { e: 2, titre: "Flacon", req: ["while"],
    enonce: `Un flacon contient 500 mL et chaque soin en utilise 35 mL. Avec une boucle, compter le nombre de soins complets possibles. Afficher uniquement ce nombre.`,
    sol: `reste = 500
soins = 0
while reste >= 35:
    reste = reste - 35
    soins = soins + 1
print(soins)` },
  { e: 2, titre: "Prix souhaité", req: ["while"], saisies: [["90"], ["85"], ["120"], ["20"]],
    enonce: `Un article coûte 120 € et son prix baisse de 10 € par semaine. Demander le prix souhaité (entier). Afficher uniquement le nombre de semaines à attendre pour que le prix soit inférieur ou égal au prix souhaité.`,
    sol: `souhaite = int(input("Prix souhaité : "))
prix = 120
semaines = 0
while prix > souhaite:
    prix = prix - 10
    semaines = semaines + 1
print(semaines)` },
  { e: 2, titre: "Doublement", req: ["while"],
    enonce: `Un compte a 50 abonnées et ce nombre double chaque mois. Afficher uniquement le nombre de mois nécessaires pour dépasser 10 000 abonnées.`,
    sol: `abonnees = 50
mois = 0
while abonnees <= 10000:
    abonnees = abonnees * 2
    mois = mois + 1
print(mois)` },
  { e: 2, titre: "Multiples", req: ["while"], saisies: [["7"], ["10"], ["25"]],
    enonce: `Demander un entier <code>n</code>. Afficher ses multiples (<code>n</code>, puis 2 fois <code>n</code>, puis 3 fois <code>n</code>...) tant qu'ils ne dépassent pas 50.`,
    sol: `n = int(input("Nombre : "))
multiple = n
while multiple <= 50:
    print(multiple)
    multiple = multiple + n` },
  { e: 2, titre: "Rendez-vous", req: ["while"],
    enonce: `Une journée compte 480 minutes de travail et un rendez-vous dure 55 minutes. Avec une boucle, compter les rendez-vous complets possibles. Afficher ce nombre, puis le nombre de minutes restantes.`,
    sol: `reste = 480
rendez_vous = 0
while reste >= 55:
    reste = reste - 55
    rendez_vous = rendez_vous + 1
print(rendez_vous)
print(reste)` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Trois essais", mode: "texte", req: ["while"], saisies: [["2580"], ["1111", "2222", "2580"], ["1111", "2222", "3333"], ["0000", "2580"]],
    enonce: `<code>and</code> relie deux conditions qui doivent être vraies en même temps. Le code secret est <code>2580</code>. Demander le code, et le redemander tant qu'il est faux et que moins de 3 essais ont été faits. Afficher ensuite <code>Accès autorisé</code> ou <code>Accès bloqué</code>.`,
    sol: `code = input("Code : ")
essais = 1
while code != "2580" and essais < 3:
    code = input("Code : ")
    essais = essais + 1
if code == "2580":
    print("Accès autorisé")
else:
    print("Accès bloqué")` },
  { e: 3, titre: "Moyenne jusqu'à -1", req: ["while"], saisies: [["12", "15", "-1"], ["10", "-1"], ["8", "9", "16", "-1"]],
    enonce: `Demander des notes une par une. La saisie s'arrête à la valeur -1, qui n'est pas une note. Afficher uniquement la moyenne des notes saisies (au moins une note est saisie).`,
    sol: `total = 0
nombre = 0
note = float(input("Note : "))
while note != -1:
    total = total + note
    nombre = nombre + 1
    note = float(input("Note : "))
print(total / nombre)` },
  { e: 3, titre: "Prix le plus élevé", req: ["while"], saisies: [["12", "30", "8", "0"], ["5", "0"], ["40", "10", "20", "0"]],
    enonce: `Demander des prix un par un jusqu'à la saisie de 0. Afficher uniquement le prix le plus élevé.`,
    sol: `maxi = 0
prix = float(input("Prix : "))
while prix != 0:
    if prix > maxi:
        maxi = prix
    prix = float(input("Prix : "))
print(maxi)` },
  { e: 3, titre: "Placement", req: ["while"],
    enonce: `Un capital de 1000 € est placé à 3 % par an. Afficher uniquement le nombre d'années nécessaires pour dépasser 1200 €.`,
    sol: `capital = 1000
annees = 0
while capital <= 1200:
    capital = capital * 1.03
    annees = annees + 1
print(annees)` },
  { e: 3, titre: "Division par soustractions", req: ["while"], saisies: [["17", "5"], ["20", "4"], ["3", "7"]],
    enonce: `Demander deux entiers positifs <code>a</code> et <code>b</code>. Avec une boucle, compter combien de fois <code>b</code> peut être retiré de <code>a</code>. Afficher ce nombre, puis ce qu'il reste de <code>a</code>.`,
    sol: `a = int(input("a : "))
b = int(input("b : "))
fois = 0
while a >= b:
    a = a - b
    fois = fois + 1
print(fois)
print(a)` },
  { e: 3, titre: "Nombre de chiffres", req: ["while"], saisies: [["7"], ["2580"], ["100"], ["99"]],
    enonce: `<code>//</code> donne le quotient entier d'une division : <code>2580 // 10</code> vaut 258. Demander un entier positif. En le divisant par 10 tant qu'il est supérieur ou égal à 10, compter son nombre de chiffres. Afficher uniquement ce nombre.`,
    sol: `n = int(input("Nombre : "))
chiffres = 1
while n >= 10:
    n = n // 10
    chiffres = chiffres + 1
print(chiffres)` },
  { e: 3, titre: "Stock et ventes", req: ["while"], saisies: [["20", "5", "5", "10"], ["10", "12"], ["30", "10", "5", "5", "4", "6"]],
    enonce: `Demander le stock de départ (entier). Tant que le stock est strictement positif, demander les ventes du jour et les retirer du stock. Afficher uniquement le nombre de jours écoulés.`,
    sol: `stock = int(input("Stock : "))
jours = 0
while stock > 0:
    ventes = int(input("Ventes du jour : "))
    stock = stock - ventes
    jours = jours + 1
print(jours)` },
  { e: 3, titre: "Efficacité", req: ["while"],
    enonce: `Un produit est efficace à 100 %. Chaque heure, son efficacité est multipliée par 0,8. Afficher uniquement le nombre d'heures au bout desquelles elle passe sous 30 %.`,
    sol: `efficacite = 100
heures = 0
while efficacite >= 30:
    efficacite = efficacite * 0.8
    heures = heures + 1
print(heures)` },
  { e: 3, titre: "Suite de Syracuse", req: ["while"], saisies: [["6"], ["1"], ["7"]],
    enonce: `<code>//</code> donne le quotient entier d'une division, et un nombre <code>n</code> est pair si <code>n % 2 == 0</code>. Demander un entier positif. Tant qu'il est différent de 1 : s'il est pair, le diviser par 2 avec <code>//</code>, sinon le multiplier par 3 et ajouter 1. Afficher chaque valeur obtenue.`,
    sol: `n = int(input("Nombre : "))
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    print(n)` },
  { e: 3, titre: "Rendu de monnaie", req: ["while"], saisies: [["47"], ["13"], ["8"], ["20"]],
    enonce: `Demander un montant entier à rendre. Rendre d'abord des billets de 10 €, puis des pièces de 2 €, puis des pièces de 1 €, à l'aide de boucles. Afficher le nombre de billets de 10 €, puis le nombre de pièces de 2 €, puis le nombre de pièces de 1 €.`,
    sol: `montant = int(input("Montant : "))
billets = 0
while montant >= 10:
    montant = montant - 10
    billets = billets + 1
pieces2 = 0
while montant >= 2:
    montant = montant - 2
    pieces2 = pieces2 + 1
print(billets)
print(pieces2)
print(montant)` }
];
