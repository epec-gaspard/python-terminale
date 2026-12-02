/* Contenu du parcours Python, Terminale Bac Pro.
   Référence : programme de mathématiques de terminale professionnelle (2019),
   module « Algorithmique et programmation ».

   Structure d'une compétence :
     exemples  : { titre, texte (HTML), code, entrees? (pour le contrôle), erreurAttendue? }
     exercices : { id, titre, enonce (HTML), depart, solution, indice, mode, tests, requis? }
                 mode  : "nombres" (compare les nombres affichés), "texte" (compare le texte), "aucun"
                 tests : [{ entrees: [...], appels: ["expression Python", ...] }]
     test      : questions "qcm" (la bonne réponse est toujours choix[0], l'ordre est mélangé à l'affichage)
                 ou "saisie" (réponse à écrire). calc: true = la réponse est contrôlée en exécutant le code.
*/
window.COURS = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: "afficher",
    titre: "Afficher et calculer",
    resume: "print, opérations",
    exemples: [
      {
        titre: "Afficher un texte",
        texte: `<code>print()</code> affiche ce qui est écrit entre les parenthèses. Un texte s'écrit entre guillemets.`,
        code: `print("Bonjour")
print("Bienvenue au salon")`
      },
      {
        titre: "Calculer",
        texte: `Python calcule comme une calculatrice : <code>+</code> <code>-</code> <code>*</code> <code>/</code>. La virgule d'un nombre s'écrit avec un point.`,
        code: `print(25 + 12)
print(40 - 15)
print(3 * 18.5)
print(45 / 2)`
      },
      {
        titre: "Priorités et puissances",
        texte: `La multiplication passe avant l'addition, sauf si des parenthèses l'imposent. <code>**</code> calcule une puissance.`,
        code: `print(2 + 3 * 4)
print((2 + 3) * 4)
print(5 ** 2)`
      },
      {
        titre: "Un texte et un calcul sur la même ligne",
        texte: `Une virgule sépare les éléments à afficher sur une même ligne.`,
        code: `print("Prix de 3 shampoings :", 3 * 8.5)
print("Total :", 35 + 22, "euros")`
      }
    ],
    exercices: [
      {
        id: "afficher-1",
        titre: "Premier message",
        enonce: `Afficher le message <code>Bonjour Python</code>.`,
        depart: `# Écrire le programme ici
`,
        solution: `print("Bonjour Python")`,
        indice: `Le texte s'écrit entre guillemets, à l'intérieur de print( ).`,
        mode: "texte",
        tests: [{}],
        requis: [{ motif: /print\s*\(/, message: "Utiliser print( )." }]
      },
      {
        id: "afficher-2",
        titre: "Total d'une prestation",
        enonce: `Une coupe coûte 28 € et un brushing 19 €. Faire calculer et afficher le total.`,
        depart: `# Écrire le programme ici
`,
        solution: `print(28 + 19)`,
        indice: `print(28 + 19) affiche le résultat du calcul.`,
        mode: "nombres",
        tests: [{}],
        requis: [{ motif: /\+/, message: "Faire calculer le total par Python avec +." }]
      },
      {
        id: "afficher-3",
        titre: "Vente de crèmes",
        enonce: `Un institut vend 12 crèmes à 23,50 € l'unité. Faire calculer et afficher le montant total.`,
        depart: `# Écrire le programme ici
`,
        solution: `print(12 * 23.5)`,
        indice: `La multiplication s'écrit * et 23,50 s'écrit 23.5.`,
        mode: "nombres",
        tests: [{}],
        requis: [{ motif: /\*/, message: "Faire calculer le montant par Python avec *." }]
      },
      {
        id: "afficher-4",
        titre: "Prix d'un soin",
        enonce: `Un forfait de 4 soins coûte 150 €. Afficher le texte <code>Prix d'un soin :</code> suivi du prix d'un soin, calculé par Python.`,
        depart: `# Écrire le programme ici
`,
        solution: `print("Prix d'un soin :", 150 / 4)`,
        indice: `print("texte", calcul) : la virgule sépare le texte et le calcul.`,
        mode: "nombres",
        tests: [{}],
        requis: [{ motif: /\//, message: "Faire calculer le prix par Python avec /." }]
      }
    ],
    test: [
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `print(4 + 3 * 2)`,
        choix: ["10", "14", "4 + 3 * 2", "9"],
        explication: `La multiplication est effectuée avant l'addition : 3 × 2 = 6, puis 4 + 6 = 10.`
      },
      {
        type: "qcm", mono: true,
        question: `Quelle instruction affiche le mot Bonjour ?`,
        choix: [`print("Bonjour")`, `print(Bonjour)`, `afficher("Bonjour")`, `Print "Bonjour"`],
        explication: `print s'écrit en minuscules, avec des parenthèses, et le texte est entre guillemets.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `print("2 + 3")`,
        choix: ["2 + 3", "5", "23", "Une erreur"],
        explication: `Entre guillemets, c'est un texte : Python l'affiche sans le calculer.`
      },
      {
        type: "qcm", mono: true,
        question: `Comment s'écrit le nombre 12,5 en Python ?`,
        choix: ["12.5", "12,5", "12;5", "12 5"],
        explication: `La virgule décimale s'écrit avec un point.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `print(20 / 4)`,
        reponse: "5.0",
        explication: `20 divisé par 4 donne 5. Python affiche 5.0 car une division donne toujours un nombre à virgule.`
      },
      {
        type: "qcm", mono: true,
        question: `Quel symbole sert à multiplier ?`,
        choix: ["*", "x", "×", "."],
        explication: `La multiplication s'écrit avec l'astérisque *.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `print("Total :", 10 * 3)`,
        choix: ["Total : 30", "Total : 10 * 3", "30", "Total : 13"],
        explication: `Le texte est affiché tel quel, puis le résultat du calcul 10 × 3.`
      }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: "variables",
    titre: "Variables",
    resume: "affectation, types",
    exemples: [
      {
        titre: "Créer une variable",
        texte: `Une variable est une boîte qui porte un nom et contient une valeur. Le signe <code>=</code> range la valeur dans la variable : c'est l'affectation.`,
        code: `prix = 35
print(prix)
print(prix * 2)`
      },
      {
        titre: "Calculer avec des variables",
        texte: `Le résultat d'un calcul peut être rangé dans une nouvelle variable.`,
        code: `prix_ht = 40
taux_tva = 0.2
prix_ttc = prix_ht + prix_ht * taux_tva
print("Prix TTC :", prix_ttc)`
      },
      {
        titre: "Modifier une variable",
        texte: `Une nouvelle affectation remplace l'ancienne valeur.`,
        code: `stock = 24
print(stock)
stock = stock - 5
print(stock)`
      },
      {
        titre: "Les types de variables",
        texte: `Quatre types à connaître : chaîne de caractères (<code>str</code>), entier (<code>int</code>), flottant, c'est-à-dire nombre à virgule (<code>float</code>), booléen (<code>bool</code>), qui vaut <code>True</code> ou <code>False</code>.`,
        code: `prenom = "Lina"
age = 18
taille = 1.65
majeure = True
print(type(prenom))
print(type(age))
print(type(taille))
print(type(majeure))`
      }
    ],
    exercices: [
      {
        id: "variables-1",
        titre: "Une première variable",
        enonce: `Créer une variable <code>prix</code> qui vaut 45, puis l'afficher.`,
        depart: `# Écrire le programme ici
`,
        solution: `prix = 45
print(prix)`,
        indice: `prix = 45 range la valeur, print(prix) l'affiche.`,
        mode: "nombres",
        tests: [{ appels: ["prix"] }],
        requis: [{ motif: /prix\s*=/, message: "Créer la variable prix avec le signe =." }]
      },
      {
        id: "variables-2",
        titre: "Coloration et soin",
        enonce: `Une coloration coûte 52 € et un soin 18 €. Ranger ces prix dans les variables <code>coloration</code> et <code>soin</code>, calculer la variable <code>total</code>, puis l'afficher.`,
        depart: `coloration = 52
# Compléter le programme
`,
        solution: `coloration = 52
soin = 18
total = coloration + soin
print(total)`,
        indice: `total = coloration + soin`,
        mode: "nombres",
        tests: [{ appels: ["coloration", "soin", "total"] }]
      },
      {
        id: "variables-3",
        titre: "Remise",
        enonce: `Un sèche-cheveux coûte 80 €. Il bénéficie d'une remise de 15 %. Calculer le prix après remise dans la variable <code>prix_final</code>, puis l'afficher.`,
        depart: `prix = 80
remise = 15
# Calculer prix_final, puis l'afficher
`,
        solution: `prix = 80
remise = 15
prix_final = prix - prix * remise / 100
print(prix_final)`,
        indice: `Le montant de la remise vaut prix * remise / 100. Il faut le retirer du prix.`,
        mode: "nombres",
        tests: [{ appels: ["prix_final"] }]
      },
      {
        id: "variables-4",
        titre: "Mélange de coloration",
        enonce: `Pour une coloration, on mélange 1 dose de colorant avec 1,5 dose d'oxydant. On utilise 60 mL de colorant. Calculer la variable <code>oxydant</code>, puis la variable <code>melange</code> (volume total), et afficher le volume du mélange.`,
        depart: `colorant = 60
# Calculer oxydant, puis melange, et afficher melange
`,
        solution: `colorant = 60
oxydant = colorant * 1.5
melange = colorant + oxydant
print(melange)`,
        indice: `oxydant = colorant * 1.5, puis melange = colorant + oxydant.`,
        mode: "nombres",
        tests: [{ appels: ["oxydant", "melange"] }]
      }
    ],
    test: [
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `a = 5
a = a + 3
print(a)`,
        choix: ["8", "5", "3", "a + 3"],
        explication: `a vaut 5, puis on lui ajoute 3 : la nouvelle valeur est 8.`
      },
      {
        type: "qcm",
        question: `Quel est le type de la valeur "28", écrite avec des guillemets ?`,
        choix: ["Chaîne de caractères (str)", "Entier (int)", "Flottant (float)", "Booléen (bool)"],
        explication: `Les guillemets indiquent un texte, même s'il ne contient que des chiffres.`
      },
      {
        type: "qcm",
        question: `Quel est le type de la valeur 19.9 ?`,
        choix: ["Flottant (float)", "Entier (int)", "Chaîne de caractères (str)", "Booléen (bool)"],
        explication: `Un nombre à virgule est un flottant.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `prix = 20
quantite = 3
print(prix * quantite)`,
        reponse: "60",
        explication: `20 × 3 = 60.`
      },
      {
        type: "qcm", mono: true,
        question: `Quelle ligne range la valeur 12 dans la variable stock ?`,
        choix: ["stock = 12", "12 = stock", "stock == 12", "stock : 12"],
        explication: `Le nom de la variable est à gauche du signe =, la valeur à droite.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `x = 10
y = x
x = 4
print(y)`,
        choix: ["10", "4", "14", "x"],
        explication: `y reçoit la valeur de x au moment de l'affectation, soit 10. Modifier x ensuite ne change pas y.`
      },
      {
        type: "qcm",
        question: `Quelles valeurs peut prendre un booléen ?`,
        choix: ["True ou False", "Un chiffre de 0 à 9", "Oui ou Non", "N'importe quel texte"],
        explication: `Un booléen ne peut valoir que True (vrai) ou False (faux).`
      }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: "saisir",
    titre: "Saisir une donnée",
    resume: "input, int, float",
    exemples: [
      {
        titre: "Poser une question",
        texte: `<code>input()</code> affiche une question, attend une réponse au clavier et la range dans une variable.`,
        code: `prenom = input("Prénom de la cliente : ")
print("Bonjour", prenom)`,
        entrees: ["Lina"]
      },
      {
        titre: "Saisir un nombre",
        texte: `<code>input()</code> renvoie toujours un texte. Pour calculer, il faut le convertir : <code>int()</code> pour un entier, <code>float()</code> pour un nombre à virgule.`,
        code: `prix = float(input("Prix de la prestation : "))
print("Prix avec la TVA :", prix * 1.2)`,
        entrees: ["30"]
      },
      {
        titre: "Deux saisies",
        texte: `Chaque <code>input()</code> pose une question.`,
        code: `nombre = int(input("Nombre de clientes : "))
prix = float(input("Prix du soin : "))
print("Recette :", nombre * prix)`,
        entrees: ["8", "32"]
      },
      {
        titre: "Le piège du texte",
        texte: `Sans conversion, la saisie reste un texte : Python le répète au lieu de le multiplier.`,
        code: `a = input("Un nombre : ")
print(a * 2)`,
        entrees: ["5"]
      }
    ],
    exercices: [
      {
        id: "saisir-1",
        titre: "Accueil",
        enonce: `Demander le prénom de la cliente, puis afficher <code>Bonjour</code> suivi de ce prénom.`,
        depart: `# Écrire le programme ici
`,
        solution: `prenom = input("Prénom : ")
print("Bonjour", prenom)`,
        indice: `prenom = input("Prénom : ") puis print("Bonjour", prenom).`,
        mode: "texte",
        tests: [{ entrees: ["Lina"] }, { entrees: ["Sarah"] }]
      },
      {
        id: "saisir-2",
        titre: "Prix TTC",
        enonce: `Demander le prix hors taxes d'une prestation, puis afficher son prix TTC (TVA de 20 %).`,
        depart: `# Écrire le programme ici
`,
        solution: `prix = float(input("Prix HT : "))
print(prix * 1.2)`,
        indice: `Convertir la saisie avec float( ). Ajouter 20 % revient à multiplier par 1.2.`,
        mode: "nombres",
        tests: [{ entrees: ["50"] }, { entrees: ["35"] }, { entrees: ["12.5"] }]
      },
      {
        id: "saisir-3",
        titre: "Chiffre d'affaires",
        enonce: `Demander le nombre de clientes de la journée, puis le prix moyen d'une prestation. Afficher le chiffre d'affaires de la journée.`,
        depart: `# Écrire le programme ici
`,
        solution: `nombre = int(input("Nombre de clientes : "))
prix = float(input("Prix moyen : "))
print(nombre * prix)`,
        indice: `Deux input( ) : le premier converti avec int( ), le second avec float( ).`,
        mode: "nombres",
        tests: [{ entrees: ["8", "32"] }, { entrees: ["12", "27.5"] }]
      },
      {
        id: "saisir-4",
        titre: "Remise saisie",
        enonce: `Demander le prix d'un produit, puis le pourcentage de remise. Afficher le prix après remise.`,
        depart: `# Écrire le programme ici
`,
        solution: `prix = float(input("Prix : "))
remise = float(input("Remise en % : "))
print(prix - prix * remise / 100)`,
        indice: `Montant de la remise : prix * remise / 100.`,
        mode: "nombres",
        tests: [{ entrees: ["80", "15"] }, { entrees: ["24", "50"] }]
      }
    ],
    test: [
      {
        type: "qcm",
        question: `Que fait l'instruction input() ?`,
        choix: ["Elle attend une saisie au clavier", "Elle affiche un résultat", "Elle effectue un calcul", "Elle arrête le programme"],
        explication: `input() attend que l'utilisatrice saisisse une réponse.`
      },
      {
        type: "qcm",
        question: `Quel est le type de la valeur renvoyée par input() ?`,
        choix: ["Toujours une chaîne de caractères", "Toujours un entier", "Toujours un flottant", "Un entier si l'on saisit des chiffres"],
        explication: `input() renvoie toujours un texte, même si l'on saisit des chiffres.`
      },
      {
        type: "qcm", mono: true,
        question: `Quelle ligne permet de saisir un nombre entier ?`,
        choix: [`n = int(input("Nombre : "))`, `n = input(int("Nombre : "))`, `n = input("Nombre : ")`, `int = input(n)`],
        explication: `La saisie est d'abord récupérée par input(), puis convertie par int().`
      },
      {
        type: "qcm", calc: true, entrees: ["4"],
        question: `L'utilisatrice saisit 4. Qu'affiche ce programme ?`,
        code: `n = input("Nombre : ")
print(n * 2)`,
        choix: ["44", "8", "n * 2", "Une erreur"],
        explication: `Sans conversion, n est le texte "4". Multiplier un texte par 2 le répète deux fois.`
      },
      {
        type: "qcm", calc: true, entrees: ["4"],
        question: `L'utilisatrice saisit 4. Qu'affiche ce programme ?`,
        code: `n = int(input("Nombre : "))
print(n + 1)`,
        choix: ["5", "41", "n + 1", "Une erreur"],
        explication: `int() convertit la saisie en entier : 4 + 1 = 5.`
      },
      {
        type: "qcm", mono: true,
        question: `Quelle fonction transforme le texte "12.5" en nombre à virgule ?`,
        choix: ["float()", "int()", "str()", "print()"],
        explication: `float() convertit un texte en flottant.`
      },
      {
        type: "saisie", calc: true, entrees: ["10", "3"],
        question: `L'utilisatrice saisit 10, puis 3. Qu'affiche ce programme ?`,
        code: `a = int(input("a : "))
b = int(input("b : "))
print(a - b)`,
        reponse: "7",
        explication: `a vaut 10 et b vaut 3 : 10 - 3 = 7.`
      }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: "conditions",
    titre: "Instructions conditionnelles",
    resume: "if, elif, else",
    exemples: [
      {
        titre: "Si...",
        texte: `Les instructions décalées de 4 espaces ne sont exécutées que si la condition est vraie. La ligne du <code>if</code> se termine par deux-points.`,
        code: `montant = float(input("Montant des achats : "))
if montant >= 50:
    print("Un échantillon est offert")
print("Merci de votre visite")`,
        entrees: ["62"]
      },
      {
        titre: "Si... sinon...",
        texte: `<code>else</code> indique ce qu'il faut faire quand la condition est fausse.`,
        code: `age = int(input("Âge de la cliente : "))
if age < 18:
    print("Tarif réduit")
else:
    print("Tarif normal")`,
        entrees: ["16"]
      },
      {
        titre: "Les comparaisons",
        texte: `Une comparaison donne un booléen. <code>==</code> égal, <code>!=</code> différent, <code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>. Attention : <code>=</code> range une valeur, <code>==</code> compare.`,
        code: `print(5 > 3)
print(5 == 3)
print(5 != 3)
print(4 <= 4)`
      },
      {
        titre: "Plusieurs cas",
        texte: `<code>elif</code> (sinon si) permet de tester une autre condition.`,
        code: `longueur = input("Cheveux courts, mi-longs ou longs ? ")
if longueur == "courts":
    prix = 25
elif longueur == "mi-longs":
    prix = 32
else:
    prix = 40
print("Prix de la coupe :", prix)`,
        entrees: ["mi-longs"]
      }
    ],
    exercices: [
      {
        id: "conditions-1",
        titre: "Majeure ou mineure",
        enonce: `Demander l'âge de la cliente. Afficher <code>Majeure</code> si elle a 18 ans ou plus, <code>Mineure</code> sinon.`,
        depart: `age = int(input("Âge : "))
# Compléter le programme
`,
        solution: `age = int(input("Âge : "))
if age >= 18:
    print("Majeure")
else:
    print("Mineure")`,
        indice: `if age >= 18: puis, sur la ligne suivante décalée, le print. Ensuite else:`,
        mode: "texte",
        tests: [{ entrees: ["18"] }, { entrees: ["17"] }, { entrees: ["30"] }]
      },
      {
        id: "conditions-2",
        titre: "Carte de fidélité",
        enonce: `Demander le montant des achats. À partir de 60 €, la cliente bénéficie d'une remise de 10 %. Afficher le montant à payer.`,
        depart: `montant = float(input("Montant : "))
# Compléter le programme
`,
        solution: `montant = float(input("Montant : "))
if montant >= 60:
    montant = montant - montant * 10 / 100
print(montant)`,
        indice: `Si montant >= 60, remplacer montant par montant - montant * 10 / 100. L'affichage se fait après le if, sans décalage.`,
        mode: "nombres",
        tests: [{ entrees: ["60"] }, { entrees: ["40"] }, { entrees: ["100"] }, { entrees: ["59"] }]
      },
      {
        id: "conditions-3",
        titre: "Niveau de fidélité",
        enonce: `Demander le nombre de points de fidélité. Afficher <code>Bronze</code> en dessous de 100 points, <code>Argent</code> de 100 à 299 points, <code>Or</code> à partir de 300 points.`,
        depart: `points = int(input("Points : "))
# Compléter le programme
`,
        solution: `points = int(input("Points : "))
if points < 100:
    print("Bronze")
elif points < 300:
    print("Argent")
else:
    print("Or")`,
        indice: `Trois cas : if points < 100, puis elif points < 300, puis else.`,
        mode: "texte",
        tests: [{ entrees: ["50"] }, { entrees: ["100"] }, { entrees: ["299"] }, { entrees: ["300"] }, { entrees: ["99"] }]
      },
      {
        id: "conditions-4",
        titre: "Le moins cher",
        enonce: `Demander le prix d'un produit chez deux fournisseurs. Afficher uniquement le prix le plus bas.`,
        depart: `# Écrire le programme ici
`,
        solution: `prix1 = float(input("Prix du fournisseur 1 : "))
prix2 = float(input("Prix du fournisseur 2 : "))
if prix1 < prix2:
    print(prix1)
else:
    print(prix2)`,
        indice: `Comparer les deux prix avec if prix1 < prix2: et afficher le bon dans chaque cas.`,
        mode: "nombres",
        tests: [{ entrees: ["12", "9"] }, { entrees: ["7", "15"] }, { entrees: ["8", "8"] }]
      }
    ],
    test: [
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `x = 7
if x > 5:
    print("A")
else:
    print("B")`,
        choix: ["A", "B", "A puis B", "Rien"],
        explication: `7 est plus grand que 5 : la condition est vraie, seul le premier bloc est exécuté.`
      },
      {
        type: "qcm", mono: true,
        question: `Quel symbole teste l'égalité de deux valeurs ?`,
        choix: ["==", "=", "!=", "=>"],
        explication: `== compare deux valeurs. Le signe = seul sert à l'affectation.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `print(3 != 3)`,
        choix: ["False", "True", "3", "Une erreur"],
        explication: `!= signifie « différent de ». 3 n'est pas différent de 3 : le résultat est False.`
      },
      {
        type: "qcm",
        question: `Que faut-il écrire à la fin de la ligne qui commence par if ?`,
        choix: ["Deux-points", "Un point-virgule", "Un point", "Rien"],
        explication: `La ligne du if se termine toujours par deux-points.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `note = 12
if note >= 16:
    print("Très bien")
elif note >= 10:
    print("Admise")
else:
    print("Refusée")`,
        choix: ["Admise", "Très bien", "Refusée", "Admise puis Refusée"],
        explication: `12 n'est pas supérieur ou égal à 16, mais il est supérieur ou égal à 10.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `prix = 40
if prix > 50:
    prix = prix - 10
print(prix)`,
        reponse: "40",
        explication: `40 n'est pas plus grand que 50 : le prix n'est pas modifié.`
      },
      {
        type: "qcm",
        question: `Comment Python reconnaît-il les instructions qui dépendent du if ?`,
        choix: ["Elles sont décalées vers la droite", "Elles sont entre parenthèses", "Elles sont écrites en majuscules", "Elles commencent par le mot if"],
        explication: `Le décalage de 4 espaces, appelé indentation, délimite le bloc du if.`
      }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: "boucle-for",
    titre: "Boucle bornée",
    resume: "for, range",
    exemples: [
      {
        titre: "Répéter",
        texte: `La boucle <code>for</code> répète les instructions décalées. Ici, 3 fois.`,
        code: `for i in range(3):
    print("Bonjour")`
      },
      {
        titre: "Le compteur",
        texte: `À chaque tour, la variable <code>i</code> change de valeur. <code>range(5)</code> donne 0, 1, 2, 3, 4.`,
        code: `for i in range(5):
    print(i)`
      },
      {
        titre: "Choisir le début et la fin",
        texte: `<code>range(1, 6)</code> va de 1 à 5 : la valeur de fin n'est pas atteinte.`,
        code: `for n in range(1, 6):
    print(n, "séance(s) :", n * 30, "euros")`
      },
      {
        titre: "Cumuler",
        texte: `Une variable placée avant la boucle permet d'additionner au fil des tours.`,
        code: `total = 0
for jour in range(1, 6):
    total = total + 12
    print("Jour", jour, ":", total, "clientes")`
      }
    ],
    exercices: [
      {
        id: "boucle-for-1",
        titre: "Répétition",
        enonce: `Afficher 4 fois le mot <code>Merci</code> à l'aide d'une boucle <code>for</code>.`,
        depart: `# Écrire le programme ici
`,
        solution: `for i in range(4):
    print("Merci")`,
        indice: `for i in range(4): puis, sur la ligne suivante décalée, le print.`,
        mode: "texte",
        tests: [{}],
        requis: [{ motif: /\bfor\b/, message: "Utiliser une boucle for." }]
      },
      {
        id: "boucle-for-2",
        titre: "De 1 à 10",
        enonce: `Afficher les entiers de 1 à 10, un par ligne.`,
        depart: `# Écrire le programme ici
`,
        solution: `for i in range(1, 11):
    print(i)`,
        indice: `range(1, 11) va de 1 à 10.`,
        mode: "nombres",
        tests: [{}],
        requis: [{ motif: /\bfor\b/, message: "Utiliser une boucle for." }]
      },
      {
        id: "boucle-for-3",
        titre: "Grille de tarifs",
        enonce: `Une manucure coûte 22 €. Afficher, un par ligne, le prix de 1, 2, 3, 4, 5 puis 6 manucures. Afficher uniquement les prix.`,
        depart: `# Écrire le programme ici
`,
        solution: `for n in range(1, 7):
    print(n * 22)`,
        indice: `Avec for n in range(1, 7), le prix de n manucures vaut n * 22.`,
        mode: "nombres",
        tests: [{}],
        requis: [{ motif: /\bfor\b/, message: "Utiliser une boucle for." }]
      },
      {
        id: "boucle-for-4",
        titre: "Recette de la journée",
        enonce: `Demander le nombre de prestations de la journée, puis le prix de chacune. Afficher uniquement le total.`,
        depart: `n = int(input("Nombre de prestations : "))
total = 0
# Compléter le programme
`,
        solution: `n = int(input("Nombre de prestations : "))
total = 0
for i in range(n):
    prix = float(input("Prix : "))
    total = total + prix
print(total)`,
        indice: `Dans la boucle for i in range(n), saisir un prix et l'ajouter à total. Afficher total après la boucle, sans décalage.`,
        mode: "nombres",
        tests: [{ entrees: ["3", "20", "35", "15"] }, { entrees: ["2", "48.5", "12"] }, { entrees: ["1", "30"] }]
      }
    ],
    test: [
      {
        type: "qcm",
        question: `Combien de fois le mot Bonjour est-il affiché ?`,
        code: `for i in range(4):
    print("Bonjour")`,
        choix: ["4 fois", "3 fois", "5 fois", "1 fois"],
        explication: `range(4) fait faire 4 tours à la boucle.`
      },
      {
        type: "qcm",
        question: `Quelles valeurs prend i dans for i in range(3) ?`,
        choix: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "3, 3, 3"],
        explication: `range(3) commence à 0 et s'arrête avant 3.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `s = 0
for i in range(1, 4):
    s = s + i
print(s)`,
        reponse: "6",
        explication: `i vaut 1, puis 2, puis 3 : 1 + 2 + 3 = 6.`
      },
      {
        type: "qcm",
        question: `Quelles valeurs donne range(2, 6) ?`,
        choix: ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5", "2 et 6"],
        explication: `La valeur de départ est incluse, la valeur de fin ne l'est pas.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ? Les lignes affichées sont séparées ici par des espaces.`,
        code: `for i in range(3):
    print("A")
print("B")`,
        choix: ["A A A B", "A B A B A B", "A B", "A A A B B B"],
        explication: `Seul le print décalé est répété. Le second n'est exécuté qu'une fois, après la boucle.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `total = 0
for i in range(5):
    total = total + 10
print(total)`,
        reponse: "50",
        explication: `La boucle ajoute 10, cinq fois de suite.`
      },
      {
        type: "qcm",
        question: `Dans quel cas utilise-t-on une boucle for ?`,
        choix: ["Quand le nombre de répétitions est connu", "Quand le nombre de répétitions est inconnu", "Pour tester une condition une seule fois", "Pour saisir une donnée"],
        explication: `La boucle for est une boucle bornée : le nombre de tours est fixé à l'avance.`
      }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: "boucle-while",
    titre: "Boucle non bornée",
    resume: "while",
    exemples: [
      {
        titre: "Tant que...",
        texte: `La boucle <code>while</code> répète les instructions décalées tant que la condition est vraie.`,
        code: `stock = 20
while stock >= 6:
    stock = stock - 6
    print("Stock restant :", stock)`
      },
      {
        titre: "Atteindre un seuil",
        texte: `Le nombre de tours n'est pas connu à l'avance. Ici, la clientèle augmente de 10 % par an.`,
        code: `clientes = 200
annees = 0
while clientes < 300:
    clientes = clientes * 1.1
    annees = annees + 1
print("Objectif atteint en", annees, "ans")`
      },
      {
        titre: "Recommencer une saisie",
        texte: `La question est reposée tant que la réponse ne convient pas. Le code attendu est 1234.`,
        code: `code = input("Code de la carte : ")
while code != "1234":
    code = input("Code faux, recommencer : ")
print("Code correct")`,
        entrees: ["0000", "1234"]
      },
      {
        titre: "La boucle sans fin",
        texte: `Si la condition reste toujours vraie, la boucle ne s'arrête jamais. Ici, l'application interrompt le programme.`,
        code: `n = 1
while n > 0:
    n = n + 1`,
        erreurAttendue: true
      }
    ],
    exercices: [
      {
        id: "boucle-while-1",
        titre: "Compte à rebours",
        enonce: `Afficher 5, 4, 3, 2, 1, un nombre par ligne, à l'aide d'une boucle <code>while</code>.`,
        depart: `n = 5
# Compléter le programme
`,
        solution: `n = 5
while n > 0:
    print(n)
    n = n - 1`,
        indice: `Tant que n > 0 : afficher n, puis lui retirer 1.`,
        mode: "nombres",
        tests: [{}],
        requis: [{ motif: /\bwhile\b/, message: "Utiliser une boucle while." }]
      },
      {
        id: "boucle-while-2",
        titre: "Économies",
        enonce: `Lina met 45 € de côté chaque mois pour acheter un lisseur à 320 €. Afficher uniquement le nombre de mois nécessaires.`,
        depart: `economies = 0
mois = 0
# Compléter le programme
`,
        solution: `economies = 0
mois = 0
while economies < 320:
    economies = economies + 45
    mois = mois + 1
print(mois)`,
        indice: `Tant que economies < 320 : ajouter 45 aux économies et 1 au nombre de mois.`,
        mode: "nombres",
        tests: [{ appels: ["mois"] }],
        requis: [{ motif: /\bwhile\b/, message: "Utiliser une boucle while." }]
      },
      {
        id: "boucle-while-3",
        titre: "Abonnées",
        enonce: `Le compte d'un salon a 150 abonnées. Ce nombre augmente de 20 % par mois. Demander l'objectif à atteindre, puis afficher uniquement le nombre de mois nécessaires pour l'atteindre.`,
        depart: `objectif = int(input("Objectif : "))
abonnees = 150
mois = 0
# Compléter le programme
`,
        solution: `objectif = int(input("Objectif : "))
abonnees = 150
mois = 0
while abonnees < objectif:
    abonnees = abonnees * 1.2
    mois = mois + 1
print(mois)`,
        indice: `Augmenter de 20 % revient à multiplier par 1.2. La boucle continue tant que abonnees < objectif.`,
        mode: "nombres",
        tests: [{ entrees: ["300"] }, { entrees: ["1000"] }, { entrees: ["100"] }],
        requis: [{ motif: /\bwhile\b/, message: "Utiliser une boucle while." }]
      },
      {
        id: "boucle-while-4",
        titre: "Saisie contrôlée",
        enonce: `Demander une note sur 20. Tant que la note saisie dépasse 20, la redemander. Afficher la note acceptée.`,
        depart: `note = float(input("Note : "))
# Compléter le programme
`,
        solution: `note = float(input("Note : "))
while note > 20:
    note = float(input("Note trop grande, recommencer : "))
print(note)`,
        indice: `Tant que note > 20 : refaire la saisie dans la même variable.`,
        mode: "nombres",
        tests: [{ entrees: ["25", "32", "14"] }, { entrees: ["18"] }, { entrees: ["21", "20"] }],
        requis: [{ motif: /\bwhile\b/, message: "Utiliser une boucle while." }]
      }
    ],
    test: [
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `n = 1
while n < 20:
    n = n * 2
print(n)`,
        reponse: "32",
        explication: `n vaut successivement 1, 2, 4, 8, 16, 32. La boucle s'arrête quand n n'est plus inférieur à 20.`
      },
      {
        type: "qcm",
        question: `À quel moment une boucle while s'arrête-t-elle ?`,
        choix: ["Quand la condition devient fausse", "Quand la condition devient vraie", "Après 10 tours", "Elle ne s'arrête jamais"],
        explication: `La boucle se répète tant que la condition est vraie.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `c = 3
while c > 0:
    c = c - 1
print(c)`,
        choix: ["0", "1", "3", "-1"],
        explication: `c vaut 3, 2, 1, puis 0. À 0, la condition c > 0 est fausse et la boucle s'arrête.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `x = 10
tours = 0
while x < 40:
    x = x + 10
    tours = tours + 1
print(tours)`,
        reponse: "3",
        explication: `x vaut 20, 30, puis 40 : la boucle a fait 3 tours.`
      },
      {
        type: "qcm",
        question: `Pourquoi ce programme ne s'arrête-t-il jamais ?`,
        code: `n = 5
while n > 0:
    print(n)`,
        choix: ["n ne change jamais : la condition reste vraie", "Il manque une instruction else", "La condition est fausse dès le début", "print ne peut pas être utilisé dans une boucle"],
        explication: `Dans la boucle, rien ne modifie n. La condition n > 0 est donc toujours vraie.`
      },
      {
        type: "qcm",
        question: `Dans quel cas choisit-on une boucle while plutôt qu'une boucle for ?`,
        choix: ["Quand le nombre de répétitions n'est pas connu à l'avance", "Quand on veut répéter exactement 10 fois", "Quand on veut afficher un texte", "Quand on veut saisir un nombre"],
        explication: `La boucle while est une boucle non bornée : elle dépend d'une condition.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `total = 0
k = 0
while total < 50:
    total = total + 20
    k = k + 1
print(k)`,
        reponse: "3",
        explication: `total vaut 20, 40, puis 60 : il faut 3 tours pour atteindre 50.`
      }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: "fonctions",
    titre: "Fonctions",
    resume: "def, arguments, return",
    exemples: [
      {
        titre: "Définir et appeler une fonction",
        texte: `<code>def</code> définit une fonction. L'argument est entre parenthèses, <code>return</code> renvoie le résultat. On l'utilise ensuite en écrivant son nom.`,
        code: `def prix_ttc(prix_ht):
    return prix_ht * 1.2

print(prix_ttc(50))
print(prix_ttc(35))`
      },
      {
        titre: "Plusieurs arguments",
        texte: `Les arguments sont séparés par des virgules.`,
        code: `def prix_remise(prix, pourcentage):
    return prix - prix * pourcentage / 100

print(prix_remise(80, 15))
print(prix_remise(24, 50))`
      },
      {
        titre: "Une condition dans une fonction",
        texte: `La valeur renvoyée peut dépendre de l'argument.`,
        code: `def tarif_coupe(longueur):
    if longueur == "courts":
        return 25
    else:
        return 40

print(tarif_coupe("courts"))
print(tarif_coupe("longs"))`
      },
      {
        titre: "Découper un problème",
        texte: `Une fonction peut en utiliser une autre : chaque fonction règle une partie du problème.`,
        code: `def prix_ttc(prix_ht):
    return prix_ht * 1.2

def recette(nombre, prix_ht):
    return nombre * prix_ttc(prix_ht)

print("Recette TTC :", recette(8, 30))`
      }
    ],
    exercices: [
      {
        id: "fonctions-1",
        titre: "Le double",
        enonce: `Compléter la fonction <code>double</code> pour qu'elle renvoie le double du nombre <code>n</code>.`,
        depart: `def double(n):
    return ...

print(double(7))`,
        solution: `def double(n):
    return n * 2

print(double(7))`,
        indice: `Remplacer les points de suspension par le calcul n * 2.`,
        mode: "aucun",
        tests: [{ appels: ["double(7)", "double(2.5)", "double(0)"] }]
      },
      {
        id: "fonctions-2",
        titre: "Prix TTC",
        enonce: `Écrire la fonction <code>prix_ttc(prix_ht)</code> qui renvoie le prix TTC d'une prestation (TVA de 20 %).`,
        depart: `def prix_ttc(prix_ht):
    return ...

print(prix_ttc(50))`,
        solution: `def prix_ttc(prix_ht):
    return prix_ht * 1.2

print(prix_ttc(50))`,
        indice: `return prix_ht * 1.2, décalé de 4 espaces sous la ligne def.`,
        mode: "aucun",
        tests: [{ appels: ["prix_ttc(50)", "prix_ttc(12.5)", "prix_ttc(0)"] }]
      },
      {
        id: "fonctions-3",
        titre: "Moyenne de trois notes",
        enonce: `Écrire la fonction <code>moyenne(a, b, c)</code> qui renvoie la moyenne de trois notes.`,
        depart: `# Écrire la fonction ici
`,
        solution: `def moyenne(a, b, c):
    return (a + b + c) / 3`,
        indice: `def moyenne(a, b, c): puis return (a + b + c) / 3. Les parenthèses sont indispensables.`,
        mode: "aucun",
        tests: [{ appels: ["moyenne(10, 12, 14)", "moyenne(8, 15.5, 11)", "moyenne(20, 20, 20)"] }]
      },
      {
        id: "fonctions-4",
        titre: "Tarif selon l'âge",
        enonce: `Écrire la fonction <code>tarif_coupe(age)</code> qui renvoie 15 pour une enfant de moins de 12 ans, et 28 sinon.`,
        depart: `# Écrire la fonction ici
`,
        solution: `def tarif_coupe(age):
    if age < 12:
        return 15
    else:
        return 28`,
        indice: `Dans la fonction : if age < 12: return 15, sinon return 28.`,
        mode: "aucun",
        tests: [{ appels: ["tarif_coupe(8)", "tarif_coupe(12)", "tarif_coupe(40)", "tarif_coupe(11)"] }]
      }
    ],
    test: [
      {
        type: "qcm", mono: true,
        question: `Quel mot-clé sert à définir une fonction ?`,
        choix: ["def", "function", "return", "define"],
        explication: `Une fonction se définit avec le mot-clé def.`
      },
      {
        type: "qcm", mono: true,
        question: `Quel mot-clé renvoie le résultat d'une fonction ?`,
        choix: ["return", "print", "def", "input"],
        explication: `return renvoie la valeur calculée par la fonction.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `def f(x):
    return 2 * x + 1

print(f(4))`,
        reponse: "9",
        explication: `f(4) = 2 × 4 + 1 = 9.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `def total(a, b):
    return a + b

print(total(3, 5) * 2)`,
        choix: ["16", "13", "8", "35"],
        explication: `total(3, 5) renvoie 8, puis 8 × 2 = 16.`
      },
      {
        type: "qcm",
        question: `Dans la ligne def prix_ttc(prix_ht): que représente prix_ht ?`,
        choix: ["L'argument de la fonction", "Le nom de la fonction", "La valeur renvoyée", "Un mot-clé de Python"],
        explication: `Le nom de la fonction est prix_ttc. Entre parenthèses se trouve son argument.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `def remise(prix):
    if prix > 100:
        return prix - 20
    return prix

print(remise(80))`,
        choix: ["80", "60", "100", "None"],
        explication: `80 n'est pas plus grand que 100 : la fonction renvoie le prix sans le modifier.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `def carre(n):
    return n * n

a = carre(3)
print(a + 1)`,
        choix: ["10", "9", "7", "4"],
        explication: `carre(3) renvoie 9, puis 9 + 1 = 10.`
      }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: "listes",
    titre: "Listes",
    resume: "créer, modifier, parcourir",
    exemples: [
      {
        titre: "Créer une liste et lire ses éléments",
        texte: `Une liste range plusieurs valeurs entre crochets. Le premier élément porte l'indice 0. <code>len()</code> donne le nombre d'éléments.`,
        code: `prix = [25, 32, 40, 18]
print(prix)
print(prix[0])
print(prix[2])
print(len(prix))`
      },
      {
        titre: "Ajouter, supprimer, modifier",
        texte: `<code>append()</code> ajoute un élément à la fin, <code>remove()</code> supprime un élément, et l'indice permet de remplacer une valeur.`,
        code: `soins = ["gommage", "masque", "modelage"]
soins.append("épilation")
print(soins)
soins.remove("masque")
print(soins)
soins[0] = "nettoyage"
print(soins)`
      },
      {
        titre: "Parcourir une liste",
        texte: `La boucle <code>for</code> prend les éléments un par un.`,
        code: `prix = [25, 32, 40, 18]
total = 0
for p in prix:
    total = total + p
print("Total :", total)
print("Moyenne :", total / len(prix))`
      },
      {
        titre: "Construire une liste par ajouts successifs",
        texte: `On part d'une liste vide, puis on ajoute les éléments un par un.`,
        code: `remises = []
for prix in [20, 30, 50]:
    remises.append(prix / 2)
print(remises)`
      },
      {
        titre: "Construire une liste en une ligne",
        texte: `Une liste peut être décrite par une règle, avec ou sans condition.`,
        code: `doubles = [2 * n for n in range(5)]
print(doubles)

prix = [25, 32, 40, 18]
chers = [p for p in prix if p >= 30]
print(chers)`
      }
    ],
    exercices: [
      {
        id: "listes-1",
        titre: "Liste de notes",
        enonce: `Créer la liste <code>notes</code> qui contient 12, 15, 9 et 17. Afficher son premier élément, puis son nombre d'éléments.`,
        depart: `# Écrire le programme ici
`,
        solution: `notes = [12, 15, 9, 17]
print(notes[0])
print(len(notes))`,
        indice: `Le premier élément est notes[0]. Le nombre d'éléments est len(notes).`,
        mode: "nombres",
        tests: [{ appels: ["notes"] }]
      },
      {
        id: "listes-2",
        titre: "Mise à jour du rayon",
        enonce: `Ajouter <code>"laque"</code> à la fin de la liste <code>produits</code>, supprimer <code>"masque"</code>, puis afficher la liste.`,
        depart: `produits = ["shampoing", "masque", "sérum"]
# Compléter le programme
`,
        solution: `produits = ["shampoing", "masque", "sérum"]
produits.append("laque")
produits.remove("masque")
print(produits)`,
        indice: `produits.append("laque") puis produits.remove("masque").`,
        mode: "aucun",
        tests: [{ appels: ["produits"] }]
      },
      {
        id: "listes-3",
        titre: "Total des ventes",
        enonce: `Calculer le total de la liste <code>ventes</code> à l'aide d'une boucle <code>for</code>, puis l'afficher.`,
        depart: `ventes = [35, 52, 28, 60, 45]
total = 0
# Compléter le programme
`,
        solution: `ventes = [35, 52, 28, 60, 45]
total = 0
for v in ventes:
    total = total + v
print(total)`,
        indice: `for v in ventes: puis total = total + v. Afficher total après la boucle.`,
        mode: "nombres",
        tests: [{ appels: ["total"] }],
        requis: [{ motif: /\bfor\b/, message: "Utiliser une boucle for." }]
      },
      {
        id: "listes-4",
        titre: "Prix TTC d'une liste",
        enonce: `À partir de la liste <code>ht</code>, construire la liste <code>ttc</code> des prix TTC (TVA de 20 %), puis l'afficher.`,
        depart: `ht = [20, 35, 50]
# Construire la liste ttc, puis l'afficher
`,
        solution: `ht = [20, 35, 50]
ttc = [p * 1.2 for p in ht]
print(ttc)`,
        indice: `Partir de ttc = [] et ajouter p * 1.2 pour chaque p de ht, ou écrire ttc = [p * 1.2 for p in ht].`,
        mode: "aucun",
        tests: [{ appels: ["ttc"] }]
      },
      {
        id: "listes-5",
        titre: "Moyenne d'une liste",
        enonce: `Écrire la fonction <code>moyenne(liste)</code> qui renvoie la moyenne des valeurs d'une liste.`,
        depart: `# Écrire la fonction ici
`,
        solution: `def moyenne(liste):
    total = 0
    for v in liste:
        total = total + v
    return total / len(liste)`,
        indice: `Dans la fonction : calculer le total avec une boucle for, puis renvoyer total / len(liste).`,
        mode: "aucun",
        tests: [{ appels: ["moyenne([10, 12, 14])", "moyenne([8, 15.5, 11, 20])", "moyenne([7])"] }]
      }
    ],
    test: [
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `L = [4, 8, 15]
print(L[1])`,
        choix: ["8", "4", "15", "1"],
        explication: `Les indices commencent à 0 : L[1] est le deuxième élément.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `L = [3, 6, 9, 12]
print(len(L))`,
        reponse: "4",
        explication: `len() donne le nombre d'éléments de la liste.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `L = [1, 2]
L.append(5)
print(L)`,
        choix: ["[1, 2, 5]", "[5, 1, 2]", "[1, 2]", "[1, 7]"],
        explication: `append() ajoute l'élément à la fin de la liste.`
      },
      {
        type: "qcm",
        question: `Quel est l'indice du premier élément d'une liste ?`,
        choix: ["0", "1", "-1", "Cela dépend de la liste"],
        explication: `En Python, les indices commencent à 0.`
      },
      {
        type: "saisie", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `s = 0
for x in [5, 10, 15]:
    s = s + x
print(s)`,
        reponse: "30",
        explication: `La boucle additionne les trois éléments : 5 + 10 + 15 = 30.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `L = [n * n for n in range(4)]
print(L)`,
        choix: ["[0, 1, 4, 9]", "[1, 4, 9, 16]", "[0, 1, 2, 3]", "[0, 2, 4, 6]"],
        explication: `n vaut 0, 1, 2, 3 et la liste contient les carrés : 0, 1, 4, 9.`
      },
      {
        type: "qcm", calc: true,
        question: `Qu'affiche ce programme ?`,
        code: `L = ["a", "b", "c"]
L.remove("b")
print(L)`,
        choix: ["['a', 'c']", "['a', 'b']", "['b']", "['a', 'b', 'c']"],
        explication: `remove() supprime l'élément indiqué.`
      }
    ]
  }
];
