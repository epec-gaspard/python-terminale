window.SUPP = window.SUPP || {};
window.SUPP["boucle-for"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "Bienvenue", mode: "texte", req: ["for"],
    enonce: `Afficher 3 fois le mot <code>Bienvenue</code>, avec une boucle.`,
    sol: `for i in range(3):
    print("Bienvenue")` },
  { e: 1, titre: "De 0 à 5", req: ["for"],
    enonce: `Afficher les entiers de 0 à 5.`,
    sol: `for i in range(6):
    print(i)` },
  { e: 1, titre: "De 1 à 20", req: ["for"],
    enonce: `Afficher les entiers de 1 à 20.`,
    sol: `for i in range(1, 21):
    print(i)` },
  { e: 1, titre: "Séances", mode: "texte", req: ["for"],
    enonce: `Afficher <code>Séance 1</code>, <code>Séance 2</code>, et ainsi de suite jusqu'à <code>Séance 5</code>, une par ligne.`,
    sol: `for n in range(1, 6):
    print("Séance", n)` },
  { e: 1, titre: "Table de 7", req: ["for"],
    enonce: `Afficher les résultats de la table de 7, de 7 × 1 à 7 × 10 : uniquement les résultats.`,
    sol: `for n in range(1, 11):
    print(7 * n)` },
  { e: 1, titre: "Doubles", req: ["for"],
    enonce: `Afficher le double de chaque entier de 1 à 8.`,
    sol: `for n in range(1, 9):
    print(2 * n)` },
  { e: 1, titre: "Mot répété", mode: "texte", req: ["for"], saisies: [["merci"], ["bravo"]],
    enonce: `Demander un mot, puis l'afficher 4 fois, une fois par ligne.`,
    sol: `mot = input("Mot : ")
for i in range(4):
    print(mot)` },
  { e: 1, titre: "Jusqu'à n", req: ["for"], saisies: [["5"], ["12"], ["1"]],
    enonce: `Demander un entier <code>n</code>, puis afficher les entiers de 1 à <code>n</code>.`,
    sol: `n = int(input("Nombre : "))
for i in range(1, n + 1):
    print(i)` },
  { e: 1, titre: "Carrés", req: ["for"],
    enonce: `Afficher le carré de chaque entier de 1 à 6.`,
    sol: `for n in range(1, 7):
    print(n * n)` },
  { e: 1, titre: "Dizaines", req: ["for"],
    enonce: `Afficher 10, 20, 30, et ainsi de suite jusqu'à 100.`,
    sol: `for n in range(1, 11):
    print(10 * n)` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "Somme de 1 à 100", req: ["for"],
    enonce: `Faire calculer la somme des entiers de 1 à 100. Afficher uniquement le résultat.`,
    sol: `total = 0
for i in range(1, 101):
    total = total + i
print(total)` },
  { e: 2, titre: "Somme jusqu'à n", req: ["for"], saisies: [["10"], ["50"], ["1"]],
    enonce: `Demander un entier <code>n</code>, puis afficher uniquement la somme des entiers de 1 à <code>n</code>.`,
    sol: `n = int(input("Nombre : "))
total = 0
for i in range(1, n + 1):
    total = total + i
print(total)` },
  { e: 2, titre: "Tarifs d'un soin", req: ["for"], saisies: [["22"], ["35"]],
    enonce: `Demander le prix d'un soin (entier). Afficher le prix de 1 soin, de 2 soins, et ainsi de suite jusqu'à 5 soins : uniquement les prix.`,
    sol: `prix = int(input("Prix d'un soin : "))
for n in range(1, 6):
    print(n * prix)` },
  { e: 2, titre: "Moyenne de quatre notes", req: ["for"], saisies: [["12", "15", "9", "10"], ["10", "14", "16", "18"]],
    enonce: `Demander 4 notes, une par une, dans une boucle. Afficher uniquement leur moyenne.`,
    sol: `total = 0
for i in range(4):
    note = float(input("Note : "))
    total = total + note
print(total / 4)` },
  { e: 2, titre: "Nombres impairs", req: ["for"],
    enonce: `<code>range(1, 20, 2)</code> avance de 2 en 2 à partir de 1. Afficher les nombres impairs de 1 à 19.`,
    sol: `for n in range(1, 20, 2):
    print(n)` },
  { e: 2, titre: "Compte à rebours", req: ["for"],
    enonce: `<code>range(10, 0, -1)</code> descend de 10 à 1. Afficher un compte à rebours de 10 à 1, puis le mot <code>Partez</code>.`,
    sol: `for n in range(10, 0, -1):
    print(n)
print("Partez")` },
  { e: 2, titre: "Épargne", req: ["for"],
    enonce: `Une apprentie met 45 € de côté chaque mois. Afficher le montant économisé à la fin de chaque mois, pendant 6 mois.`,
    sol: `total = 0
for mois in range(6):
    total = total + 45
    print(total)` },
  { e: 2, titre: "Table au choix", req: ["for"], saisies: [["7"], ["9"]],
    enonce: `Demander un entier, puis afficher les résultats de sa table de multiplication, de 1 à 10 : uniquement les résultats.`,
    sol: `n = int(input("Table de : "))
for i in range(1, 11):
    print(n * i)` },
  { e: 2, titre: "Clientes de la semaine", req: ["for"], saisies: [["12", "15", "9", "20", "18", "25"], ["10", "10", "10", "10", "10", "10"]],
    enonce: `Un salon est ouvert 6 jours par semaine. Demander le nombre de clientes de chaque jour, dans une boucle. Afficher uniquement le total de la semaine.`,
    sol: `total = 0
for jour in range(6):
    clientes = int(input("Clientes du jour : "))
    total = total + clientes
print(total)` },
  { e: 2, titre: "Abonnées", req: ["for"],
    enonce: `Un compte a 300 abonnées et en gagne 20 par mois. Afficher le nombre d'abonnées à la fin de chaque mois, pendant 8 mois.`,
    sol: `abonnees = 300
for mois in range(8):
    abonnees = abonnees + 20
    print(abonnees)` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Croissance", req: ["for", "round"],
    enonce: `<code>round(x)</code> arrondit <code>x</code> à l'entier le plus proche. Un salon compte 200 clientes et ce nombre augmente de 10 % par an. Afficher le nombre de clientes à la fin de chaque année, arrondi à l'entier, pendant 5 ans.`,
    sol: `clientes = 200
for annee in range(5):
    clientes = clientes * 1.1
    print(round(clientes))` },
  { e: 3, titre: "Factorielle", req: ["for"], saisies: [["5"], ["1"], ["10"]],
    enonce: `Demander un entier <code>n</code>, puis afficher uniquement le produit 1 × 2 × 3 × ... × <code>n</code>.`,
    sol: `n = int(input("Nombre : "))
produit = 1
for i in range(1, n + 1):
    produit = produit * i
print(produit)` },
  { e: 3, titre: "Notes au-dessus de 10", req: ["for"], saisies: [["12", "8", "10", "15", "9.5"], ["4", "6", "8", "9", "3"], ["10", "10", "10", "10", "10"]],
    enonce: `Demander 5 notes, dans une boucle. Afficher uniquement le nombre de notes supérieures ou égales à 10.`,
    sol: `compteur = 0
for i in range(5):
    note = float(input("Note : "))
    if note >= 10:
        compteur = compteur + 1
print(compteur)` },
  { e: 3, titre: "Prix le plus élevé", req: ["for"], saisies: [["12", "30", "8", "25", "19"], ["50", "10", "20", "30", "40"], ["5", "6", "7", "8", "9"]],
    enonce: `Demander 5 prix, dans une boucle. Afficher uniquement le prix le plus élevé.`,
    sol: `maxi = 0
for i in range(5):
    prix = float(input("Prix : "))
    if prix > maxi:
        maxi = prix
print(maxi)` },
  { e: 3, titre: "Multiples de 3", req: ["for"],
    enonce: `Afficher les multiples de 3, de 3 à 30.`,
    sol: `for n in range(1, 11):
    print(3 * n)` },
  { e: 3, titre: "Somme des nombres pairs", req: ["for"],
    enonce: `<code>range(2, 101, 2)</code> avance de 2 en 2 à partir de 2. Faire calculer la somme des nombres pairs de 2 à 100. Afficher uniquement le résultat.`,
    sol: `total = 0
for n in range(2, 101, 2):
    total = total + n
print(total)` },
  { e: 3, titre: "Démarque", req: ["for"],
    enonce: `Un appareil coûte 500 €. Son prix baisse de 20 % chaque semaine. Afficher le prix à la fin de chaque semaine, pendant 4 semaines.`,
    sol: `prix = 500
for semaine in range(4):
    prix = prix - prix * 20 / 100
    print(prix)` },
  { e: 3, titre: "Rectangle d'étoiles", mode: "texte", req: ["for"],
    enonce: `Multiplier un texte le répète : <code>"*" * 8</code> donne <code>********</code>. Afficher un rectangle de 4 lignes de 8 étoiles.`,
    sol: `for i in range(4):
    print("*" * 8)` },
  { e: 3, titre: "Triangle d'étoiles", mode: "texte", req: ["for"],
    enonce: `Multiplier un texte le répète : <code>"*" * 3</code> donne <code>***</code>. Afficher un triangle de 5 lignes : 1 étoile sur la première, 2 sur la deuxième, et ainsi de suite jusqu'à 5.`,
    sol: `for n in range(1, 6):
    print("*" * n)` },
  { e: 3, titre: "Suite arithmétique", req: ["for"],
    enonce: `Une suite commence à 5 et augmente de 3 à chaque terme. Afficher ses 10 premiers termes.`,
    sol: `terme = 5
for i in range(10):
    print(terme)
    terme = terme + 3` }
];
