window.SUPP = window.SUPP || {};
window.SUPP["listes"] = [
  /* ------------------------------------------------------------ une étoile */
  { e: 1, titre: "Créer une liste", mode: "aucun", appels: ["prix"],
    enonce: `Créer la liste <code>prix</code> contenant 12, 18 et 25, dans cet ordre.`,
    sol: `prix = [12, 18, 25]` },
  { e: 1, titre: "Premier et troisième", mode: "texte", req: [[/prenoms\s*\[/, "Lire les éléments avec leur indice."]],
    depart: `prenoms = ["Lina", "Emma", "Sarah"]
# Écrire la suite ici
`,
    enonce: `Afficher le premier élément de la liste <code>prenoms</code>, puis le troisième, un par ligne.`,
    sol: `prenoms = ["Lina", "Emma", "Sarah"]
print(prenoms[0])
print(prenoms[2])` },
  { e: 1, titre: "Longueur", req: ["len"],
    depart: `soins = ["visage", "corps", "mains", "pieds", "dos"]
# Écrire la suite ici
`,
    enonce: `Afficher le nombre d'éléments de la liste <code>soins</code>, avec <code>len( )</code>.`,
    sol: `soins = ["visage", "corps", "mains", "pieds", "dos"]
print(len(soins))` },
  { e: 1, titre: "Ajouter", mode: "aucun", appels: ["stock"], req: ["append"],
    depart: `stock = ["lime", "coton"]
# Écrire la suite ici
`,
    enonce: `Ajouter le texte <code>vernis</code> à la fin de la liste <code>stock</code>, avec <code>append( )</code>.`,
    sol: `stock = ["lime", "coton"]
stock.append("vernis")` },
  { e: 1, titre: "Modifier", mode: "aucun", appels: ["prix"], req: [[/prix\s*\[\s*1\s*\]\s*=/, "Modifier l'élément avec son indice."]],
    depart: `prix = [12, 18, 25]
# Écrire la suite ici
`,
    enonce: `Remplacer le deuxième élément de la liste <code>prix</code> par 20.`,
    sol: `prix = [12, 18, 25]
prix[1] = 20` },
  { e: 1, titre: "Supprimer", mode: "aucun", appels: ["produits"], req: [[/\.remove\s*\(/, "Utiliser remove( )."]],
    depart: `produits = ["shampoing", "gel", "laque"]
# Écrire la suite ici
`,
    enonce: `Supprimer <code>gel</code> de la liste <code>produits</code>, avec <code>remove( )</code>.`,
    sol: `produits = ["shampoing", "gel", "laque"]
produits.remove("gel")` },
  { e: 1, titre: "Parcourir", req: ["for"],
    depart: `prix = [12, 18, 25, 30]
# Écrire la suite ici
`,
    enonce: `Afficher chaque élément de la liste <code>prix</code>, un par ligne, avec une boucle.`,
    sol: `prix = [12, 18, 25, 30]
for p in prix:
    print(p)` },
  { e: 1, titre: "Liste vide", mode: "aucun", appels: ["clientes"], req: ["append"],
    enonce: `Créer une liste vide <code>clientes</code>, puis lui ajouter <code>Lina</code> et <code>Emma</code>, dans cet ordre, avec <code>append( )</code>.`,
    sol: `clientes = []
clientes.append("Lina")
clientes.append("Emma")` },
  { e: 1, titre: "Deuxième élément", mode: "aucun", appels: ["n"], req: [[/notes\s*\[/, "Lire l'élément avec son indice."]],
    depart: `notes = [14, 9, 17]
# Écrire la suite ici
`,
    enonce: `Ranger le deuxième élément de la liste <code>notes</code> dans la variable <code>n</code>.`,
    sol: `notes = [14, 9, 17]
n = notes[1]` },
  { e: 1, titre: "Premier et dernier", req: [[/prix\s*\[/, "Lire les éléments avec leur indice."], "+"],
    depart: `prix = [12, 18, 25, 30]
# Écrire la suite ici
`,
    enonce: `Afficher la somme du premier et du dernier élément de la liste <code>prix</code>.`,
    sol: `prix = [12, 18, 25, 30]
print(prix[0] + prix[3])` },

  /* ---------------------------------------------------------- deux étoiles */
  { e: 2, titre: "Multiples de 5", mode: "aucun", appels: ["multiples"], req: ["for", "append"],
    enonce: `Créer une liste vide <code>multiples</code>, puis lui ajouter, dans une boucle, les multiples de 5 de 5 à 50.`,
    sol: `multiples = []
for n in range(1, 11):
    multiples.append(5 * n)` },
  { e: 2, titre: "Doubler", mode: "aucun", appels: ["doubles"],
    depart: `prix = [12, 18, 25]
# Écrire la suite ici
`,
    enonce: `Construire la liste <code>doubles</code> contenant le double de chaque élément de <code>prix</code>.`,
    sol: `prix = [12, 18, 25]
doubles = []
for p in prix:
    doubles.append(2 * p)` },
  { e: 2, titre: "Prix supérieurs à 20", mode: "aucun", appels: ["chers"],
    depart: `prix = [12, 35, 20, 48, 9, 22]
# Écrire la suite ici
`,
    enonce: `Construire la liste <code>chers</code> des éléments de <code>prix</code> strictement supérieurs à 20.`,
    sol: `prix = [12, 35, 20, 48, 9, 22]
chers = []
for p in prix:
    if p > 20:
        chers.append(p)` },
  { e: 2, titre: "Compter les notes", req: ["for"],
    depart: `notes = [12, 8, 10, 15, 9, 17]
# Écrire la suite ici
`,
    enonce: `Avec une boucle, compter les éléments de <code>notes</code> supérieurs ou égaux à 10. Afficher uniquement ce nombre.`,
    sol: `notes = [12, 8, 10, 15, 9, 17]
compteur = 0
for note in notes:
    if note >= 10:
        compteur = compteur + 1
print(compteur)` },
  { e: 2, titre: "Saisir une liste", mode: "aucun", appels: ["prenoms"], req: ["append"],
    saisies: [["Lina", "Emma", "Sarah"], ["Anna", "Jade", "Rose"]],
    enonce: `Créer une liste vide <code>prenoms</code>. Demander 3 prénoms et les ajouter à la liste, dans l'ordre de saisie.`,
    sol: `prenoms = []
for i in range(3):
    prenom = input("Prénom : ")
    prenoms.append(prenom)` },
  { e: 2, titre: "Carrés", mode: "aucun", appels: ["carres"],
    enonce: `Construire la liste <code>carres</code> des carrés des entiers de 1 à 6.`,
    sol: `carres = [n * n for n in range(1, 7)]` },
  { e: 2, titre: "Le plus élevé", mode: "aucun", appels: ["maxi"], req: ["for"],
    depart: `prix = [12, 35, 20, 48, 9]
# Écrire la suite ici
`,
    enonce: `Avec une boucle, ranger dans la variable <code>maxi</code> l'élément le plus élevé de la liste <code>prix</code>.`,
    sol: `prix = [12, 35, 20, 48, 9]
maxi = prix[0]
for p in prix:
    if p > maxi:
        maxi = p` },
  { e: 2, titre: "Soldes", mode: "aucun", appels: ["soldes"],
    depart: `prix = [40, 60, 100]
# Écrire la suite ici
`,
    enonce: `Construire la liste <code>soldes</code> des éléments de <code>prix</code> diminués de 25 %.`,
    sol: `prix = [40, 60, 100]
soldes = [p - p * 25 / 100 for p in prix]` },
  { e: 2, titre: "Dernier élément", mode: "texte", req: [[/\[\s*-\s*1\s*\]/, "Utiliser l'indice -1."]],
    depart: `rendez_vous = ["9 h", "11 h", "14 h", "16 h"]
# Écrire la suite ici
`,
    enonce: `L'indice <code>-1</code> désigne le dernier élément d'une liste. Afficher le dernier élément de la liste <code>rendez_vous</code>.`,
    sol: `rendez_vous = ["9 h", "11 h", "14 h", "16 h"]
print(rendez_vous[-1])` },
  { e: 2, titre: "Prix et quantités", req: ["for"],
    depart: `prix = [12, 18, 25]
quantites = [3, 1, 2]
# Écrire la suite ici
`,
    enonce: `<code>range(len(prix))</code> donne les indices 0, 1 et 2. Calculer le montant total de la commande : chaque élément de <code>prix</code> multiplié par l'élément de <code>quantites</code> de même indice. Afficher uniquement ce total.`,
    sol: `prix = [12, 18, 25]
quantites = [3, 1, 2]
total = 0
for i in range(len(prix)):
    total = total + prix[i] * quantites[i]
print(total)` },

  /* --------------------------------------------------------- trois étoiles */
  { e: 3, titre: "Fonction total", mode: "aucun", appels: ["total([12, 18, 25])", "total([])", "total([4.5, 5.5])"],
    enonce: `Écrire la fonction <code>total(liste)</code> qui renvoie la somme des éléments de la liste.`,
    sol: `def total(liste):
    somme = 0
    for x in liste:
        somme = somme + x
    return somme` },
  { e: 3, titre: "Fonction maximum", mode: "aucun", appels: ["maximum([12, 35, 20])", "maximum([5])", "maximum([3, 9, 9, 1])"],
    enonce: `Écrire la fonction <code>maximum(liste)</code> qui renvoie le plus grand élément de la liste.`,
    sol: `def maximum(liste):
    maxi = liste[0]
    for x in liste:
        if x > maxi:
            maxi = x
    return maxi` },
  { e: 3, titre: "Fonction au_dessus", mode: "aucun", appels: ["au_dessus([12, 35, 20, 48], 20)", "au_dessus([1, 2], 5)"],
    enonce: `Écrire la fonction <code>au_dessus(liste, seuil)</code> qui renvoie la liste des éléments strictement supérieurs à <code>seuil</code>.`,
    sol: `def au_dessus(liste, seuil):
    return [x for x in liste if x > seuil]` },
  { e: 3, titre: "Notes reçues", mode: "aucun", appels: ["recues"],
    req: [[/\[.*\bfor\b.*\bif\b.*\]/, "Construire la liste en une ligne, avec for et if entre crochets."]],
    depart: `notes = [12, 8, 10, 15, 9, 17]
# Écrire la suite ici
`,
    enonce: `Construire en une seule ligne la liste <code>recues</code> des éléments de <code>notes</code> supérieurs ou égaux à 10.`,
    sol: `notes = [12, 8, 10, 15, 9, 17]
recues = [n for n in notes if n >= 10]` },
  { e: 3, titre: "Saisie jusqu'à fin", appels: ["prenoms"],
    saisies: [["Lina", "Emma", "fin"], ["fin"], ["Anna", "Jade", "Rose", "Zoé", "fin"]],
    enonce: `Demander des prénoms un par un et les ajouter à la liste <code>prenoms</code>. La saisie s'arrête au mot <code>fin</code>, qui n'est pas ajouté. Afficher ensuite uniquement le nombre de prénoms.`,
    sol: `prenoms = []
prenom = input("Prénom : ")
while prenom != "fin":
    prenoms.append(prenom)
    prenom = input("Prénom : ")
print(len(prenoms))` },
  { e: 3, titre: "Fonction liste_ttc", mode: "aucun", appels: ["liste_ttc([10, 20, 50])", "liste_ttc([])"],
    enonce: `Écrire la fonction <code>liste_ttc(liste)</code> qui renvoie la liste des prix multipliés par 1,2.`,
    sol: `def liste_ttc(liste):
    return [p * 1.2 for p in liste]` },
  { e: 3, titre: "Fonction compter", mode: "aucun",
    appels: [`compter(["oui", "non", "oui"], "oui")`, "compter([1, 2, 3], 5)", "compter([4, 4, 4], 4)"],
    enonce: `Écrire la fonction <code>compter(liste, valeur)</code> qui renvoie le nombre d'éléments de la liste égaux à <code>valeur</code>.`,
    sol: `def compter(liste, valeur):
    compteur = 0
    for x in liste:
        if x == valeur:
            compteur = compteur + 1
    return compteur` },
  { e: 3, titre: "Cumul", mode: "aucun", appels: ["cumul"],
    depart: `ventes = [5, 8, 3, 10]
# Écrire la suite ici
`,
    enonce: `Construire la liste <code>cumul</code> : chacun de ses éléments est le total des ventes depuis le début de la liste <code>ventes</code>. Ici, le résultat attendu est <code>[5, 13, 16, 26]</code>, obtenu avec une boucle.`,
    req: ["for"],
    sol: `ventes = [5, 8, 3, 10]
cumul = []
total = 0
for v in ventes:
    total = total + v
    cumul.append(total)` },
  { e: 3, titre: "Inverser", mode: "aucun", appels: ["inverse"], req: ["for"],
    depart: `jours = ["lundi", "mardi", "mercredi", "jeudi"]
# Écrire la suite ici
`,
    enonce: `<code>range(len(jours) - 1, -1, -1)</code> donne les indices du dernier au premier. Construire, avec une boucle, la liste <code>inverse</code> contenant les éléments de <code>jours</code> dans l'ordre inverse.`,
    sol: `jours = ["lundi", "mardi", "mercredi", "jeudi"]
inverse = []
for i in range(len(jours) - 1, -1, -1):
    inverse.append(jours[i])` },
  { e: 3, titre: "Fonction etendue", mode: "aucun", appels: ["etendue([12, 35, 20])", "etendue([7])", "etendue([3, 9, 1, 4])"],
    enonce: `Écrire la fonction <code>etendue(liste)</code> qui renvoie l'écart entre le plus grand et le plus petit élément de la liste.`,
    sol: `def etendue(liste):
    mini = liste[0]
    maxi = liste[0]
    for x in liste:
        if x < mini:
            mini = x
        if x > maxi:
            maxi = x
    return maxi - mini` }
];
