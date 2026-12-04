window.SUPP = window.SUPP || {};
window.SUPP["conditions"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "Positif ou négatif", mode: "texte", saisies: [["5"], ["-3"], ["0"]],
    enonce: `Demander un nombre entier. Afficher <code>Positif</code> s'il est supérieur ou égal à 0, sinon <code>Négatif</code>.`,
    sol: `n = int(input("Nombre : "))
if n >= 0:
    print("Positif")
else:
    print("Négatif")` },
  { e: 1, titre: "Ouvert ou fermé", mode: "texte", saisies: [["8"], ["9"], ["14"]],
    enonce: `Demander l'heure (entier). Afficher <code>Ouvert</code> à partir de 9 h, sinon <code>Fermé</code>.`,
    sol: `heure = int(input("Heure : "))
if heure >= 9:
    print("Ouvert")
else:
    print("Fermé")` },
  { e: 1, titre: "Mot de passe", mode: "texte", saisies: [["beaute"], ["coiffure"]],
    enonce: `Demander un mot de passe. Afficher <code>Accès autorisé</code> s'il vaut <code>beaute</code>, sinon <code>Accès refusé</code>.`,
    sol: `mot = input("Mot de passe : ")
if mot == "beaute":
    print("Accès autorisé")
else:
    print("Accès refusé")` },
  { e: 1, titre: "Stock faible", mode: "texte", saisies: [["9"], ["10"], ["3"], ["25"]],
    enonce: `Demander un stock (entier). Afficher <code>À commander</code> s'il est inférieur à 10, sinon <code>Stock suffisant</code>.`,
    sol: `stock = int(input("Stock : "))
if stock < 10:
    print("À commander")
else:
    print("Stock suffisant")` },
  { e: 1, titre: "Égalité", mode: "texte", saisies: [["4", "4"], ["4", "7"]],
    enonce: `Demander deux nombres entiers. Afficher <code>Identiques</code> s'ils sont égaux, sinon <code>Différents</code>.`,
    sol: `a = int(input("Premier nombre : "))
b = int(input("Second nombre : "))
if a == b:
    print("Identiques")
else:
    print("Différents")` },
  { e: 1, titre: "Le plus grand de deux", saisies: [["4", "9"], ["12", "5"], ["6", "6"]],
    enonce: `Demander deux nombres entiers, puis afficher le plus grand des deux.`,
    sol: `a = int(input("Premier nombre : "))
b = int(input("Second nombre : "))
if a > b:
    print(a)
else:
    print(b)` },
  { e: 1, titre: "Admise", mode: "texte", saisies: [["10"], ["9.5"], ["14"]],
    enonce: `Demander une note (nombre à virgule). Afficher <code>Admise</code> à partir de 10, sinon <code>Refusée</code>.`,
    sol: `note = float(input("Note : "))
if note >= 10:
    print("Admise")
else:
    print("Refusée")` },
  { e: 1, titre: "Livraison", mode: "texte", saisies: [["40"], ["39.9"], ["75"]],
    enonce: `Demander le montant d'une commande. Afficher <code>Livraison offerte</code> à partir de 40 €, sinon <code>Livraison payante</code>.`,
    sol: `montant = float(input("Montant : "))
if montant >= 40:
    print("Livraison offerte")
else:
    print("Livraison payante")` },
  { e: 1, titre: "Rendez-vous", mode: "texte", saisies: [["oui"], ["non"]],
    enonce: `Demander <code>oui</code> ou <code>non</code>. Afficher <code>Rendez-vous confirmé</code> si la réponse est <code>oui</code>, sinon <code>Rendez-vous annulé</code>.`,
    sol: `reponse = input("Confirmer (oui ou non) : ")
if reponse == "oui":
    print("Rendez-vous confirmé")
else:
    print("Rendez-vous annulé")` },
  { e: 1, titre: "Température de la cire", mode: "texte", saisies: [["42"], ["42.5"], ["38"]],
    enonce: `Demander la température de la cire (nombre à virgule). Afficher <code>Trop chaude</code> si elle dépasse 42 °C, sinon <code>Utilisable</code>.`,
    sol: `temperature = float(input("Température : "))
if temperature > 42:
    print("Trop chaude")
else:
    print("Utilisable")` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "Pair ou impair", mode: "texte", saisies: [["4"], ["7"], ["0"]], req: ["%"],
    enonce: `L'opérateur <code>%</code> donne le reste d'une division : un nombre <code>n</code> est pair si <code>n % 2 == 0</code>. Demander un entier, puis afficher <code>Pair</code> ou <code>Impair</code>.`,
    sol: `n = int(input("Nombre : "))
if n % 2 == 0:
    print("Pair")
else:
    print("Impair")` },
  { e: 2, titre: "Remise conditionnelle", saisies: [["100"], ["120"], ["80"]],
    enonce: `Demander le montant d'un achat. S'il dépasse 100 €, appliquer une remise de 15 %. Afficher le montant à payer.`,
    sol: `montant = float(input("Montant : "))
if montant > 100:
    montant = montant - montant * 15 / 100
print(montant)` },
  { e: 2, titre: "Trois tarifs", saisies: [["8"], ["12"], ["17"], ["18"], ["40"]],
    enonce: `Demander un âge. Le tarif est de 15 € avant 12 ans, de 20 € de 12 à 17 ans et de 28 € à partir de 18 ans. Afficher le tarif.`,
    sol: `age = int(input("Âge : "))
if age < 12:
    print(15)
elif age < 18:
    print(20)
else:
    print(28)` },
  { e: 2, titre: "Mention", mode: "texte", saisies: [["16"], ["15"], ["12"], ["11.9"], ["18.5"]],
    enonce: `Demander une moyenne. Afficher <code>Très bien</code> à partir de 16, <code>Bien</code> à partir de 14, <code>Assez bien</code> à partir de 12, sinon <code>Sans mention</code>.`,
    sol: `moyenne = float(input("Moyenne : "))
if moyenne >= 16:
    print("Très bien")
elif moyenne >= 14:
    print("Bien")
elif moyenne >= 12:
    print("Assez bien")
else:
    print("Sans mention")` },
  { e: 2, titre: "Frais de port", saisies: [["30"], ["40"], ["55"]],
    enonce: `Demander le montant d'une commande. En dessous de 40 €, ajouter 5,90 € de frais de port. Afficher le montant à payer.`,
    sol: `montant = float(input("Montant : "))
if montant < 40:
    montant = montant + 5.9
print(montant)` },
  { e: 2, titre: "Signe", mode: "texte", saisies: [["5"], ["-2"], ["0"]],
    enonce: `Demander un nombre entier. Afficher <code>Positif</code>, <code>Négatif</code> ou <code>Nul</code>.`,
    sol: `n = int(input("Nombre : "))
if n > 0:
    print("Positif")
elif n < 0:
    print("Négatif")
else:
    print("Nul")` },
  { e: 2, titre: "Durée de pose", saisies: [["fins"], ["normaux"], ["denses"]],
    enonce: `Demander le type de cheveux : <code>fins</code>, <code>normaux</code> ou <code>denses</code>. Afficher la durée de pose en minutes : 20, 30 ou 40.`,
    sol: `cheveux = input("Type de cheveux : ")
if cheveux == "fins":
    print(20)
elif cheveux == "normaux":
    print(30)
else:
    print(40)` },
  { e: 2, titre: "Stock et commande", mode: "texte", saisies: [["10", "4"], ["3", "5"], ["6", "6"]],
    enonce: `Demander le stock, puis la quantité commandée (entiers). Afficher <code>Commande validée</code> si le stock suffit, sinon <code>Stock insuffisant</code>.`,
    sol: `stock = int(input("Stock : "))
commande = int(input("Quantité commandée : "))
if commande <= stock:
    print("Commande validée")
else:
    print("Stock insuffisant")` },
  { e: 2, titre: "Trois âges", mode: "texte", saisies: [["17"], ["18"], ["59"], ["60"], ["75"]],
    enonce: `Demander un âge. Afficher <code>Mineure</code> avant 18 ans, <code>Senior</code> à partir de 60 ans, sinon <code>Majeure</code>.`,
    sol: `age = int(input("Âge : "))
if age < 18:
    print("Mineure")
elif age >= 60:
    print("Senior")
else:
    print("Majeure")` },
  { e: 2, titre: "Paiement", mode: "texte", saisies: [["37", "50"], ["20", "10"], ["15", "15"]],
    enonce: `Demander le prix, puis la somme donnée (entiers). Si la somme suffit, afficher uniquement la monnaie à rendre, sinon afficher <code>Montant insuffisant</code>.`,
    sol: `prix = int(input("Prix : "))
paye = int(input("Somme donnée : "))
if paye >= prix:
    print(paye - prix)
else:
    print("Montant insuffisant")` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Entre deux bornes", mode: "texte", saisies: [["18"], ["24"], ["17"], ["25"], ["21"]],
    enonce: `<code>and</code> relie deux conditions qui doivent être vraies en même temps. Demander la température d'une cabine (entier). Afficher <code>Correcte</code> si elle est comprise entre 18 et 24, bornes incluses, sinon <code>À régler</code>.`,
    sol: `temperature = int(input("Température : "))
if temperature >= 18 and temperature <= 24:
    print("Correcte")
else:
    print("À régler")` },
  { e: 3, titre: "Le plus grand de trois", saisies: [["3", "9", "5"], ["9", "3", "5"], ["3", "5", "9"], ["7", "7", "2"]],
    enonce: `Demander trois nombres entiers, puis afficher le plus grand des trois.`,
    sol: `a = int(input("Premier nombre : "))
b = int(input("Deuxième nombre : "))
c = int(input("Troisième nombre : "))
grand = a
if b > grand:
    grand = b
if c > grand:
    grand = c
print(grand)` },
  { e: 3, titre: "Horaires d'ouverture", mode: "texte", saisies: [["9"], ["18"], ["19"], ["8"], ["22"]],
    enonce: `<code>and</code> relie deux conditions qui doivent être vraies en même temps. Demander l'heure (entier). Le salon est ouvert de 9 h à 19 h : afficher <code>Ouvert</code> si l'heure vaut au moins 9 et reste strictement inférieure à 19, sinon <code>Fermé</code>.`,
    sol: `heure = int(input("Heure : "))
if heure >= 9 and heure < 19:
    print("Ouvert")
else:
    print("Fermé")` },
  { e: 3, titre: "Coupe et âge", saisies: [["30", "courte"], ["30", "longue"], ["8", "courte"], ["11", "longue"], ["12", "longue"]],
    enonce: `Demander un âge, puis le type de coupe : <code>courte</code> ou <code>longue</code>. Une coupe courte coûte 20 €, une coupe longue 32 €. Avant 12 ans, le prix est divisé par 2. Afficher le prix.`,
    sol: `age = int(input("Âge : "))
coupe = input("Coupe (courte ou longue) : ")
if coupe == "courte":
    prix = 20
else:
    prix = 32
if age < 12:
    prix = prix / 2
print(prix)` },
  { e: 3, titre: "Fidélité progressive", saisies: [["2", "80"], ["5", "80"], ["10", "80"], ["20", "80"], ["15", "60"]],
    enonce: `Demander le nombre de visites, puis le montant. La remise est de 5 % à partir de 5 visites, de 10 % à partir de 10 visites et de 15 % à partir de 20 visites. Afficher le montant à payer.`,
    sol: `visites = int(input("Nombre de visites : "))
montant = float(input("Montant : "))
if visites >= 20:
    taux = 15
elif visites >= 10:
    taux = 10
elif visites >= 5:
    taux = 5
else:
    taux = 0
print(montant - montant * taux / 100)` },
  { e: 3, titre: "Calculatrice", saisies: [["8", "+", "5"], ["8", "-", "5"], ["8", "*", "5"]],
    enonce: `Demander un nombre, puis un opérateur (<code>+</code>, <code>-</code> ou <code>*</code>), puis un second nombre. Afficher uniquement le résultat du calcul.`,
    sol: `a = float(input("Premier nombre : "))
operateur = input("Opérateur : ")
b = float(input("Second nombre : "))
if operateur == "+":
    print(a + b)
elif operateur == "-":
    print(a - b)
else:
    print(a * b)` },
  { e: 3, titre: "Jour de fermeture", mode: "texte", saisies: [["dimanche"], ["lundi"], ["mardi"], ["samedi"]],
    enonce: `<code>or</code> relie deux conditions dont une seule doit être vraie. Demander un jour de la semaine. Afficher <code>Fermé</code> si le jour est <code>dimanche</code> ou <code>lundi</code>, sinon <code>Ouvert</code>.`,
    sol: `jour = input("Jour : ")
if jour == "dimanche" or jour == "lundi":
    print("Fermé")
else:
    print("Ouvert")` },
  { e: 3, titre: "Ordre croissant", saisies: [["9", "4"], ["4", "9"], ["5", "5"]],
    enonce: `Demander deux nombres entiers, puis les afficher du plus petit au plus grand, sur une même ligne.`,
    sol: `a = int(input("Premier nombre : "))
b = int(input("Second nombre : "))
if a <= b:
    print(a, b)
else:
    print(b, a)` },
  { e: 3, titre: "Heures supplémentaires", saisies: [["35", "12"], ["39", "12"], ["30", "10"]],
    enonce: `Demander le nombre d'heures travaillées dans la semaine, puis le taux horaire. Jusqu'à 35 h, chaque heure est payée au taux normal. Au-delà, chaque heure supplémentaire est payée 25 % de plus. Afficher le salaire de la semaine.`,
    sol: `heures = float(input("Heures travaillées : "))
taux = float(input("Taux horaire : "))
if heures <= 35:
    salaire = heures * taux
else:
    salaire = 35 * taux + (heures - 35) * taux * 1.25
print(salaire)` },
  { e: 3, titre: "Gamme de prix", mode: "texte", saisies: [["19.9"], ["20"], ["50"], ["50.5"], ["8"]],
    enonce: `Demander un prix. Afficher <code>Économique</code> en dessous de 20 €, <code>Standard</code> de 20 € à 50 € inclus, <code>Premium</code> au-delà.`,
    sol: `prix = float(input("Prix : "))
if prix < 20:
    print("Économique")
elif prix <= 50:
    print("Standard")
else:
    print("Premium")` }
];
