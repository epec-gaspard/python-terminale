(function () {
  "use strict";

  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
  const CLE = "python-tbp-v1";
  const NB_QUESTIONS = 5;
  const SEUIL = 4;
  const ESSAIS_AVANT_CORRECTION = 2;
  const COURS = window.COURS;
  const PROF = new URLSearchParams(location.search).has("prof");
  const SYMBOLES = [["Tab", "    "], [":", ":"], ["(", "("], [")", ")"], ['"', '"'], ["=", "="], ["[", "["], ["]", "]"],
    ["<", "<"], [">", ">"], ["+", "+"], ["-", "-"], ["*", "*"], ["/", "/"], [",", ","], ["#", "#"]];

  /* ------------------------------------------------------------------
     Exercices supplémentaires (fichiers du dossier supplements/)
     Écriture abrégée : e (étoiles), titre, enonce, sol, mode, saisies, appels, depart, req.
  ------------------------------------------------------------------ */
  const REQUIS = {
    "for": [/\bfor\b/, "Utiliser une boucle for."],
    "while": [/\bwhile\b/, "Utiliser une boucle while."],
    "+": [/\+/, "Faire effectuer le calcul par Python avec +."],
    "-": [/-/, "Faire effectuer le calcul par Python avec -."],
    "*": [/\*/, "Faire effectuer le calcul par Python avec *."],
    "/": [/\//, "Faire effectuer le calcul par Python avec /."],
    "**": [/\*\*/, "Utiliser l'opérateur **."],
    "//": [/\/\//, "Utiliser l'opérateur //."],
    "%": [/%/, "Utiliser l'opérateur %."],
    "round": [/round\s*\(/, "Utiliser round( )."],
    "len": [/len\s*\(/, "Utiliser len( )."],
    "append": [/\.append\s*\(/, "Utiliser append( )."]
  };

  function cleTitre(t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  COURS.forEach(function (c) {
    c.supplements = ((window.SUPP || {})[c.id] || []).map(function (x) {
      const appels = x.appels || [];
      return {
        id: c.id + "-x" + x.e + "-" + cleTitre(x.titre),
        e: x.e,
        titre: x.titre,
        enonce: x.enonce,
        depart: x.depart || "# Écrire le programme ici\n",
        solution: x.sol,
        mode: x.mode || "nombres",
        tests: x.saisies ? x.saisies.map(function (s) { return { entrees: s, appels: appels }; }) : [{ appels: appels }],
        requis: (x.req || []).map(function (r) {
          const q = typeof r === "string" ? REQUIS[r] : r;
          return { motif: q[0], message: q[1] };
        })
      };
    });
  });

  /* ------------------------------------------------------------------
     Moteur Python (exécuté dans Pyodide)
  ------------------------------------------------------------------ */
  const MOTEUR = String.raw`
import sys, io, json, re, math, traceback
from contextlib import redirect_stdout

_LIMITE_PAS = 200000
_LIMITE_SORTIE = 20000

class _Arret(Exception):
    pass

class _Attente(Exception):
    pass

class _Sortie(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > _LIMITE_SORTIE:
            raise _Arret("Le programme affiche trop de lignes : la boucle s'arrête-t-elle ?")
        return super().write(s)

def _message(e):
    if isinstance(e, IndentationError):
        return "Indentation incorrecte : vérifier le décalage au début de la ligne."
    if isinstance(e, SyntaxError):
        return "Écriture incorrecte : vérifier les parenthèses, les guillemets et les deux-points."
    if isinstance(e, NameError):
        nom = getattr(e, "name", None)
        debut = ("Le nom « %s » est inconnu" % nom) if nom else "Nom inconnu"
        return debut + " : vérifier l'orthographe, ou créer la variable avant de l'utiliser."
    if isinstance(e, ZeroDivisionError):
        return "Division par zéro."
    if isinstance(e, IndexError):
        return "Indice en dehors de la liste."
    if isinstance(e, ValueError):
        return "Conversion impossible : la valeur n'est pas un nombre valide."
    if isinstance(e, TypeError):
        return "Opération impossible avec ces types de valeurs (par exemple un texte et un nombre)."
    if isinstance(e, AttributeError):
        return "Cette opération n'existe pas pour ce type de valeur."
    return "Erreur pendant l'exécution."

def _executer(code, entrees, appels=None, interactif=False):
    file = [str(v) for v in entrees]
    sortie = _Sortie()
    pas = [0]

    def _trace(frame, event, arg):
        if frame.f_code.co_filename != "<programme>":
            return None
        pas[0] += 1
        if pas[0] > _LIMITE_PAS:
            raise _Arret("Le programme ne s'arrête pas : la condition de la boucle reste toujours vraie.")
        return _trace

    def _input(message=""):
        message = str(message)
        if not file:
            if interactif:
                raise _Attente(message)
            raise _Arret("Le programme demande plus de saisies que prévu.")
        valeur = file.pop(0)
        if interactif:
            sortie.write(message + valeur + "\n")
        return valeur

    env = {"__name__": "__main__", "input": _input}
    erreur = None
    attente = None
    valeurs = []
    try:
        objet = compile(code, "<programme>", "exec")
        with redirect_stdout(sortie):
            sys.settrace(_trace)
            try:
                exec(objet, env)
                for a in (appels or []):
                    valeurs.append(eval(compile(a, "<appel>", "eval"), env))
            finally:
                sys.settrace(None)
    except _Attente as e:
        attente = str(e)
    except _Arret as e:
        erreur = {"message": str(e), "detail": "", "ligne": None}
    except BaseException as e:
        ligne = None
        if isinstance(e, SyntaxError) and e.filename == "<programme>":
            ligne = e.lineno
        else:
            for f in traceback.extract_tb(e.__traceback__):
                if f.filename == "<programme>":
                    ligne = f.lineno
        detail = type(e).__name__
        texte = e.msg if isinstance(e, SyntaxError) else str(e)
        if texte:
            detail += ": " + texte
        erreur = {"message": _message(e), "detail": detail, "ligne": ligne}
    return {"sortie": sortie.getvalue(), "erreur": erreur, "attente": attente, "valeurs": valeurs}

def _executer_json(code, entrees_json, interactif):
    r = _executer(code, json.loads(entrees_json), None, bool(interactif))
    del r["valeurs"]
    return json.dumps(r)

def _nombres(t):
    return [float(x.replace(",", ".")) for x in re.findall(r"-?\d+(?:[.,]\d+)?", t)]

def _texte(t):
    lignes = []
    for l in t.splitlines():
        l = " ".join(re.sub(r"[.,;:!?]", " ", l).split()).casefold()
        if l:
            lignes.append(l)
    return lignes

def _proche(a, b):
    return math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-6)

def _egal(a, b):
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) == type(b) and a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return _proche(a, b)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_egal(x, y) for x, y in zip(a, b))
    return type(a) == type(b) and a == b

def _verifier(code, solution, tests, mode):
    for t in tests:
        entrees = t.get("entrees", [])
        appels = t.get("appels", [])
        ref = _executer(solution, entrees, appels)
        res = _executer(code, entrees, appels)
        base = {"ok": False, "entrees": entrees}
        if ref["erreur"]:
            return dict(base, interne=True, erreur=ref["erreur"])
        if res["erreur"]:
            return dict(base, erreur=res["erreur"], sortie=res["sortie"])
        if mode == "nombres":
            a, b = _nombres(ref["sortie"]), _nombres(res["sortie"])
            ok = len(a) == len(b) and all(_proche(x, y) for x, y in zip(a, b))
        elif mode == "texte":
            ok = _texte(ref["sortie"]) == _texte(res["sortie"])
        else:
            ok = True
        if not ok:
            return dict(base, attendu=ref["sortie"], obtenu=res["sortie"])
        for a, vr, ve in zip(appels, ref["valeurs"], res["valeurs"]):
            if not _egal(vr, ve):
                return dict(base, appel=a, attendu=repr(vr), obtenu=repr(ve), rien=(ve is None))
    return {"ok": True}

def _verifier_json(code, solution, tests_json, mode):
    return json.dumps(_verifier(code, solution, json.loads(tests_json), mode))
`;

  let pyPromesse = null;
  let pyPret = false;

  function chargerPython() {
    if (!pyPromesse) {
      pyPromesse = new Promise(function (resoudre, rejeter) {
        const s = document.createElement("script");
        s.src = PYODIDE + "pyodide.js";
        s.onload = function () {
          window.loadPyodide({ indexURL: PYODIDE }).then(function (py) {
            py.runPython(MOTEUR);
            pyPret = true;
            resoudre(py);
          }).catch(rejeter);
        };
        s.onerror = function () { s.remove(); rejeter(new Error("chargement")); };
        document.head.appendChild(s);
      });
      pyPromesse.catch(function () { pyPromesse = null; });
    }
    return pyPromesse;
  }

  async function executer(code, entrees, interactif) {
    const py = await chargerPython();
    py.globals.set("_a_code", code);
    py.globals.set("_a_entrees", JSON.stringify(entrees || []));
    py.globals.set("_a_inter", !!interactif);
    return JSON.parse(py.runPython("_executer_json(_a_code, _a_entrees, _a_inter)"));
  }

  async function verifier(exo, code) {
    const py = await chargerPython();
    py.globals.set("_a_code", code);
    py.globals.set("_a_solution", exo.solution);
    py.globals.set("_a_tests", JSON.stringify(exo.tests));
    py.globals.set("_a_mode", exo.mode);
    return JSON.parse(py.runPython("_verifier_json(_a_code, _a_solution, _a_tests, _a_mode)"));
  }

  /* ------------------------------------------------------------------
     Données de progression (enregistrées sur l'appareil)
  ------------------------------------------------------------------ */
  function lire() {
    try {
      const d = JSON.parse(localStorage.getItem(CLE));
      if (d && d.profils) return d;
    } catch (e) { /* stockage indisponible ou illisible */ }
    return { profils: {}, courant: null };
  }

  let donnees = lire();
  const profilProf = { prenom: "Professeur", niveau: COURS.length, exos: {}, brouillons: {} };

  function ecrire() {
    if (PROF) return;
    try { localStorage.setItem(CLE, JSON.stringify(donnees)); } catch (e) { /* stockage indisponible */ }
  }

  function profil() {
    if (PROF) return profilProf;
    return donnees.courant ? donnees.profils[donnees.courant] || null : null;
  }

  function cleProfil(prenom) {
    return prenom.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ");
  }

  function hachage(texte) {
    let h = 2166136261;
    for (let i = 0; i < texte.length; i++) {
      h ^= texte.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function codeReprise(cle, niveau) {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let h = hachage(cle + "|" + niveau + "|parcours-python");
    let s = "";
    for (let i = 0; i < 4; i++) {
      s += alphabet[h % 32];
      h = Math.floor(h / 32);
    }
    return niveau + s;
  }

  function niveauDepuisCode(cle, code) {
    const c = code.trim().toUpperCase().replace(/\s+/g, "");
    for (let n = 0; n <= COURS.length; n++) {
      if (codeReprise(cle, n) === c) return n;
    }
    return null;
  }

  /* ------------------------------------------------------------------
     Outils d'affichage
  ------------------------------------------------------------------ */
  function h(balise, props) {
    const e = document.createElement(balise);
    for (const k in props || {}) {
      const v = props[k];
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    const enfants = Array.prototype.slice.call(arguments, 2).flat(Infinity);
    for (const c of enfants) {
      if (c != null && c !== false) e.append(c);
    }
    return e;
  }

  const vue = document.getElementById("vue");
  const zoneEleve = document.getElementById("eleve");
  const dialogue = document.getElementById("dialogue");

  function melanger(liste) {
    const t = liste.slice();
    for (let i = t.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const x = t[i]; t[i] = t[j]; t[j] = x;
    }
    return t;
  }

  /* ------------------------------------------------------------------
     Éditeur de code
  ------------------------------------------------------------------ */
  function editeur(code, surChangement) {
    const numeros = h("div", { class: "numeros", "aria-hidden": "true" });
    const zone = h("textarea", {
      class: "code", spellcheck: "false", autocapitalize: "off", autocomplete: "off",
      autocorrect: "off", rows: "1", "aria-label": "Programme Python"
    });
    const miroir = h("div", { class: "code miroir", "aria-hidden": "true" });
    zone.value = code;
    let largeur = -1;

    /* Les lignes longues passent à la ligne : chaque numéro prend la hauteur réelle de sa ligne. */
    function ajuster() {
      const lignes = zone.value.split("\n");
      largeur = zone.clientWidth;
      miroir.style.width = largeur + "px";
      miroir.replaceChildren.apply(miroir, lignes.map(function (l) { return h("div", null, l || "​"); }));
      numeros.replaceChildren.apply(numeros, lignes.map(function (l, i) {
        const d = h("div", null, String(i + 1));
        const hauteur = miroir.children[i].offsetHeight;
        if (hauteur) d.style.height = hauteur + "px";
        return d;
      }));
      zone.style.height = "auto";
      zone.style.height = zone.scrollHeight + "px";
    }

    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        if (zone.clientWidth !== largeur) ajuster();
      }).observe(zone);
    }

    function signaler() {
      ajuster();
      if (surChangement) surChangement(zone.value);
    }

    function inserer(texte) {
      zone.setRangeText(texte, zone.selectionStart, zone.selectionEnd, "end");
      signaler();
    }

    zone.addEventListener("input", signaler);

    zone.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        inserer("    ");
      } else if (e.key === "Backspace" && zone.selectionStart === zone.selectionEnd) {
        const p = zone.selectionStart;
        const debut = zone.value.lastIndexOf("\n", p - 1) + 1;
        const avant = zone.value.slice(debut, p);
        if (avant.length >= 4 && avant.length % 4 === 0 && /^ +$/.test(avant)) {
          e.preventDefault();
          zone.setRangeText("", p - 4, p, "end");
          signaler();
        }
      }
    });

    zone.addEventListener("beforeinput", function (e) {
      if (e.inputType !== "insertLineBreak" && e.inputType !== "insertParagraph") return;
      e.preventDefault();
      const p = zone.selectionStart;
      const debut = zone.value.lastIndexOf("\n", p - 1) + 1;
      const avant = zone.value.slice(debut, p);
      let retrait = avant.match(/^ */)[0];
      if (/:\s*$/.test(avant)) retrait += "    ";
      inserer("\n" + retrait);
    });

    const touches = h("div", { class: "touches" }, SYMBOLES.map(function (s) {
      return h("button", {
        type: "button", tabindex: "-1",
        onpointerdown: function (e) { e.preventDefault(); },
        onclick: function () { zone.focus(); inserer(s[1]); }
      }, s[0]);
    }));

    ajuster();
    return {
      racine: h("div", { class: "editeur" }, touches, h("div", { class: "editeur-corps" }, numeros, zone, miroir)),
      valeur: function () { return zone.value; },
      definir: function (v) { zone.value = v; signaler(); }
    };
  }

  /* ------------------------------------------------------------------
     Console
  ------------------------------------------------------------------ */
  function blocErreur(e) {
    return h("div", { class: "erreur" },
      h("p", null, e.ligne ? h("strong", null, "Ligne " + e.ligne + " : ") : null, e.message),
      e.detail ? h("code", null, e.detail) : null);
  }

  function afficherSortie(cible, r) {
    cible.hidden = false;
    cible.replaceChildren();
    if (r.sortie) cible.append(h("pre", { class: "sortie" }, r.sortie));
    if (r.erreur) cible.append(blocErreur(r.erreur));
    if (!r.sortie && !r.erreur && r.attente == null) {
      cible.append(h("pre", { class: "sortie muet" }, "Le programme n'affiche rien."));
    }
  }

  function panne(cible) {
    cible.hidden = false;
    cible.replaceChildren(h("div", { class: "erreur" },
      h("p", null, "Python n'a pas pu être chargé. Vérifier la connexion internet, puis réessayer.")));
  }

  async function avecPython(bouton, cible, action) {
    const libelle = bouton.textContent;
    bouton.disabled = true;
    try {
      if (!pyPret) bouton.textContent = "Chargement de Python…";
      await chargerPython();
      bouton.textContent = "Exécution…";
      await new Promise(function (r) { setTimeout(r, 30); });
      await action();
    } catch (e) {
      if (pyPret) {
        cible.hidden = false;
        cible.replaceChildren(h("div", { class: "erreur" }, h("p", null, "Le programme n'a pas pu être exécuté."),
          h("code", null, String(e && e.message || e))));
      } else {
        panne(cible);
      }
    } finally {
      bouton.disabled = false;
      bouton.textContent = libelle;
    }
  }

  /* Exécution avec saisies : le programme est relancé à chaque réponse. */
  async function executerInteractif(code, cible) {
    const saisies = [];
    async function tour() {
      const r = await executer(code, saisies, true);
      afficherSortie(cible, r);
      if (r.attente != null) {
        const champ = h("input", { type: "text", class: "saisie", autocomplete: "off", autocapitalize: "off", "aria-label": r.attente || "Saisie" });
        const formulaire = h("form", {
          class: "ligne-saisie",
          onsubmit: function (e) { e.preventDefault(); saisies.push(champ.value); tour(); }
        }, r.attente ? h("span", { class: "invite" }, r.attente) : null, champ, h("button", { type: "submit", class: "bouton clair petit" }, "Valider"));
        cible.append(formulaire);
        champ.focus({ preventScroll: true });
      }
    }
    await tour();
  }

  /* ------------------------------------------------------------------
     Connexion
  ------------------------------------------------------------------ */
  function vueConnexion() {
    zoneEleve.hidden = true;
    const prenom = h("input", { type: "text", id: "champ-prenom", autocomplete: "off", maxlength: "30", required: true });
    const code = h("input", { type: "text", id: "champ-code", autocomplete: "off", autocapitalize: "characters", maxlength: "8" });
    const alerte = h("p", { class: "alerte", hidden: true, role: "alert" });

    function valider(e) {
      e.preventDefault();
      const nom = prenom.value.trim().replace(/\s+/g, " ");
      const cle = cleProfil(nom);
      if (!cle) return;
      let niveau = 0;
      if (code.value.trim()) {
        niveau = niveauDepuisCode(cle, code.value);
        if (niveau == null) {
          alerte.textContent = "Code de reprise incorrect pour ce prénom.";
          alerte.hidden = false;
          return;
        }
      }
      const existant = donnees.profils[cle];
      if (existant) {
        existant.niveau = Math.max(existant.niveau, niveau);
      } else {
        donnees.profils[cle] = { prenom: nom, niveau: niveau, exos: {}, brouillons: {} };
      }
      donnees.courant = cle;
      ecrire();
      location.hash = "#/";
      rendre();
    }

    vue.replaceChildren(h("form", { class: "connexion carte", onsubmit: valider },
      h("h1", null, "Python"),
      h("p", { class: "sous-titre" }, "Terminale Bac Pro"),
      h("label", { for: "champ-prenom" }, "Prénom"), prenom,
      h("label", { for: "champ-code" }, "Code de reprise ", h("span", { class: "facultatif" }, "(facultatif)")), code,
      alerte,
      h("button", { type: "submit", class: "bouton" }, "Commencer")));
    prenom.focus();
  }

  function ouvrirProfil() {
    const p = profil();
    const cle = donnees.courant;
    dialogue.replaceChildren(
      h("h2", null, p.prenom),
      h("p", { class: "etiquette" }, "Code de reprise"),
      h("p", { class: "code-reprise" }, codeReprise(cle, p.niveau)),
      h("div", { class: "actions" },
        h("button", { type: "button", class: "bouton clair", onclick: function () {
          dialogue.close();
          donnees.courant = null;
          ecrire();
          location.hash = "#/";
          rendre();
        } }, "Changer d'élève"),
        h("button", { type: "button", class: "bouton", onclick: function () { dialogue.close(); } }, "Fermer")));
    dialogue.showModal();
  }

  /* ------------------------------------------------------------------
     Accueil : liste des compétences
  ------------------------------------------------------------------ */
  function vueAccueil() {
    const p = profil();
    vue.replaceChildren(
      h("h1", null, "Compétences"),
      h("ol", { class: "parcours" }, COURS.map(function (c, i) {
        const valide = i < p.niveau;
        const ouvert = i <= p.niveau;
        const contenu = [
          h("span", { class: "rang" }, String(i + 1)),
          h("span", { class: "intitule" }, h("strong", null, c.titre), h("span", { class: "resume" }, c.resume)),
          h("span", { class: "etat " + (valide ? "valide" : ouvert ? "encours" : "ferme") }, valide ? "Validée" : ouvert ? "En cours" : "Verrouillée")
        ];
        return h("li", null, ouvert
          ? h("a", { class: "etape", href: "#/c/" + c.id }, contenu)
          : h("div", { class: "etape verrou", "aria-disabled": "true" }, contenu));
      })));
  }

  /* ------------------------------------------------------------------
     Compétence : exemples, exercices, test
  ------------------------------------------------------------------ */
  function vueCompetence(i, onglet) {
    const c = COURS[i];
    const onglets = [["exemples", "Exemples"], ["exercices", "Exercices"], ["test", "Test"],
      ["supplementaires", "Exercices supplémentaires", "Suppléments"]];
    if (!onglets.some(function (o) { return o[0] === onglet; })) onglet = "exemples";
    const corps = h("div", { class: "corps" });
    vue.replaceChildren(
      h("a", { class: "retour", href: "#/" }, "← Compétences"),
      h("h1", null, (i + 1) + ". " + c.titre),
      h("nav", { class: "onglets", "aria-label": "Parties de la compétence" }, onglets.map(function (o) {
        return h("a", { href: "#/c/" + c.id + "/" + o[0], class: o[0] === onglet ? "actif" : "", "aria-current": o[0] === onglet ? "page" : null },
          o[2] ? [h("span", { class: "long" }, o[1]), h("span", { class: "court" }, o[2])] : o[1]);
      })),
      corps);
    if (onglet === "exemples") rendreExemples(c, corps);
    else if (onglet === "exercices") rendreExercices(c, corps);
    else if (onglet === "supplementaires") rendreSupplementaires(c, corps);
    else rendreTest(c, i, corps);
    chargerPython().catch(function () { /* signalé au moment de l'exécution */ });
  }

  function rendreExemples(c, corps) {
    c.exemples.forEach(function (ex) {
      const ed = editeur(ex.code);
      const console_ = h("div", { class: "console", hidden: true, "aria-live": "polite" });
      const lancer = h("button", { type: "button", class: "bouton" }, "Exécuter");
      lancer.addEventListener("click", function () {
        avecPython(lancer, console_, function () { return executerInteractif(ed.valeur(), console_); });
      });
      const initial = h("button", { type: "button", class: "bouton clair", onclick: function () {
        ed.definir(ex.code);
        console_.hidden = true;
      } }, "Réinitialiser");
      corps.append(h("section", { class: "carte" },
        h("h2", null, ex.titre),
        h("p", { class: "texte", html: ex.texte }),
        ed.racine,
        h("div", { class: "actions" }, lancer, initial),
        console_));
    });
    corps.append(h("div", { class: "suite" }, h("a", { class: "bouton", href: "#/c/" + c.id + "/exercices" }, "Passer aux exercices")));
  }

  function resultatVerification(r) {
    const blocs = [];
    if (r.entrees && r.entrees.length) {
      blocs.push(h("p", { class: "etiquette" }, r.entrees.length > 1 ? "Saisies utilisées" : "Saisie utilisée"),
        h("pre", { class: "sortie" }, r.entrees.join("\n")));
    }
    if (r.erreur) {
      blocs.push(blocErreur(r.erreur));
    } else if (r.appel) {
      blocs.push(h("p", { class: "etiquette" }, "Valeur de"), h("pre", { class: "sortie" }, r.appel),
        h("p", { class: "etiquette" }, "Valeur attendue"), h("pre", { class: "sortie" }, r.attendu),
        h("p", { class: "etiquette" }, "Valeur obtenue"), h("pre", { class: "sortie" }, r.rien ? "aucune (None)" : r.obtenu));
      if (r.rien) blocs.push(h("p", null, "La fonction ne renvoie rien : utiliser return."));
    } else {
      blocs.push(h("p", { class: "etiquette" }, "Affichage attendu"), h("pre", { class: "sortie" }, r.attendu || " "),
        h("p", { class: "etiquette" }, "Affichage obtenu"), h("pre", { class: "sortie" + (r.obtenu ? "" : " muet") }, r.obtenu || "Le programme n'affiche rien."));
    }
    return h("div", { class: "bilan echec" }, h("p", { class: "verdict" }, "Ce n'est pas encore le résultat attendu."), blocs);
  }

  function badgeReussi(exo, p) {
    return h("span", { class: "etat valide", hidden: !p.exos[exo.id] }, "Réussi");
  }

  /* Énoncé, éditeur, boutons et retours d'un exercice (onglets Exercices et Exercices supplémentaires). */
  function corpsExercice(exo, p, badge) {
      let echecs = 0;
      const ed = editeur(p.brouillons[exo.id] != null ? p.brouillons[exo.id] : exo.depart, function (v) {
        p.brouillons[exo.id] = v;
        ecrire();
      });
      const console_ = h("div", { class: "console", hidden: true, "aria-live": "polite" });
      const retour = h("div", { class: "retour-exo", hidden: true, "aria-live": "polite" });
      const lancer = h("button", { type: "button", class: "bouton clair" }, "Exécuter");
      const controle = h("button", { type: "button", class: "bouton" }, "Vérifier");
      const indice = h("button", { type: "button", class: "bouton lien", hidden: !exo.indice }, "Indice");
      const correction = h("button", { type: "button", class: "bouton lien", hidden: !(PROF || p.exos[exo.id]) }, "Correction");
      const aide = h("div", { class: "aide", hidden: true });

      lancer.addEventListener("click", function () {
        retour.hidden = true;
        avecPython(lancer, console_, function () { return executerInteractif(ed.valeur(), console_); });
      });

      controle.addEventListener("click", function () {
        console_.hidden = true;
        const code = ed.valeur();
        const sansCommentaires = code.replace(/#.*$/gm, "");
        const manque = (exo.requis || []).find(function (q) { return !q.motif.test(sansCommentaires); });
        if (manque) {
          retour.hidden = false;
          retour.replaceChildren(h("div", { class: "bilan echec" }, h("p", { class: "verdict" }, manque.message)));
          return;
        }
        avecPython(controle, retour, async function () {
          const r = await verifier(exo, code);
          retour.hidden = false;
          if (r.ok) {
            p.exos[exo.id] = true;
            ecrire();
            badge.hidden = false;
            correction.hidden = false;
            retour.replaceChildren(h("div", { class: "bilan succes" }, h("p", { class: "verdict" }, "Exercice réussi.")));
          } else {
            echecs++;
            if (echecs >= ESSAIS_AVANT_CORRECTION) correction.hidden = false;
            retour.replaceChildren(resultatVerification(r));
          }
        });
      });

      indice.addEventListener("click", function () {
        aide.hidden = false;
        aide.replaceChildren(h("p", { class: "etiquette" }, "Indice"), h("p", null, exo.indice));
      });
      correction.addEventListener("click", function () {
        aide.hidden = false;
        aide.replaceChildren(h("p", { class: "etiquette" }, "Correction"), h("pre", { class: "listing" }, exo.solution));
      });

      return [
        h("p", { class: "texte", html: exo.enonce }),
        ed.racine,
        h("div", { class: "actions" }, controle, lancer, indice, correction),
        aide, console_, retour];
  }

  function rendreExercices(c, corps) {
    const p = profil();
    c.exercices.forEach(function (exo, n) {
      const badge = badgeReussi(exo, p);
      corps.append(h("section", { class: "carte" },
        h("div", { class: "tete-exo" }, h("h2", null, "Exercice " + (n + 1) + " · " + exo.titre), badge),
        corpsExercice(exo, p, badge)));
    });
    corps.append(h("div", { class: "suite" }, h("a", { class: "bouton", href: "#/c/" + c.id + "/test" }, "Passer au test")));
  }

  /* Exercices supplémentaires : trois niveaux, chaque exercice s'ouvre au clic. */
  let etoilesChoisies = 1;

  function rendreSupplementaires(c, corps) {
    const p = profil();
    const liste = h("div", { class: "replis" });
    const boutons = [1, 2, 3].map(function (n) {
      return h("button", {
        type: "button", "aria-label": "Niveau " + n + " sur 3",
        onclick: function () { etoilesChoisies = n; montrer(); }
      }, "★".repeat(n));
    });

    function montrer() {
      boutons.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k + 1 === etoilesChoisies)); });
      const exos = c.supplements.filter(function (x) { return x.e === etoilesChoisies; });
      liste.replaceChildren.apply(liste, exos.map(function (exo, n) {
        const badge = badgeReussi(exo, p);
        const bloc = h("details", { class: "carte repli" },
          h("summary", { class: "tete-exo" }, h("span", { class: "titre-repli" }, (n + 1) + " · " + exo.titre), badge));
        let pret = false;
        bloc.addEventListener("toggle", function () {
          if (!bloc.open || pret) return;
          pret = true;
          bloc.append.apply(bloc, corpsExercice(exo, p, badge));
        });
        return bloc;
      }));
    }

    corps.append(h("div", { class: "niveaux", role: "group", "aria-label": "Niveau de difficulté" }, boutons), liste);
    montrer();
  }

  /* ---------------------------- Test ---------------------------- */
  function normaliser(s) {
    return String(s).trim().replace(/\s+/g, " ").toLowerCase();
  }

  function memeReponse(a, b) {
    a = normaliser(a); b = normaliser(b);
    if (a === b) return true;
    if (a === "" || b === "") return false;
    const x = Number(a.replace(",", ".")), y = Number(b.replace(",", "."));
    return !isNaN(x) && !isNaN(y) && x === y;
  }

  function rendreTest(c, i, corps) {
    const p = profil();
    const valide = i < p.niveau;

    function accueilTest() {
      corps.replaceChildren(h("section", { class: "carte centre" },
        valide ? h("p", null, h("span", { class: "etat valide" }, "Compétence validée")) : null,
        h("p", { class: "texte" }, NB_QUESTIONS + " questions. La compétence est validée à partir de " + SEUIL + " bonnes réponses."),
        h("div", { class: "actions centre" },
          h("button", { type: "button", class: "bouton", onclick: passer }, valide ? "Refaire le test" : "Commencer le test"),
          valide && i + 1 < COURS.length ? h("a", { class: "bouton clair", href: "#/c/" + COURS[i + 1].id }, "Compétence suivante") : null)));
    }

    function passer() {
      const questions = melanger(c.test).slice(0, NB_QUESTIONS).map(function (q) {
        return { q: q, choix: q.type === "qcm" ? melanger(q.choix) : null, reponse: "" };
      });
      const alerte = h("p", { class: "alerte", hidden: true, role: "alert" }, "Répondre à toutes les questions avant de valider.");

      const blocs = questions.map(function (item, n) {
        const q = item.q;
        let zone;
        if (q.type === "qcm") {
          zone = h("div", { class: "choix" + (q.calc || q.mono ? " mono" : "") }, item.choix.map(function (texte) {
            const radio = h("input", { type: "radio", name: "q" + n });
            radio.addEventListener("change", function () { item.reponse = texte; });
            return h("label", null, radio, h("span", null, texte));
          }));
        } else {
          const champ = h("input", { type: "text", class: "reponse", autocomplete: "off", autocapitalize: "off", "aria-label": "Réponse" });
          champ.addEventListener("input", function () { item.reponse = champ.value; });
          zone = champ;
        }
        return h("section", { class: "carte question" },
          h("h2", null, "Question " + (n + 1)),
          h("p", { class: "texte" }, q.question),
          q.code ? h("pre", { class: "listing" }, q.code) : null,
          zone);
      });

      corps.replaceChildren(h("form", { onsubmit: function (e) {
        e.preventDefault();
        if (questions.some(function (it) { return normaliser(it.reponse) === ""; })) {
          alerte.hidden = false;
          return;
        }
        corriger(questions);
      } }, blocs, alerte, h("div", { class: "suite" }, h("button", { type: "submit", class: "bouton" }, "Valider le test"))));
      window.scrollTo(0, 0);
    }

    function corriger(questions) {
      let score = 0;
      const blocs = questions.map(function (item, n) {
        const q = item.q;
        const bonne = q.type === "qcm" ? q.choix[0] : q.reponse;
        const juste = q.type === "qcm" ? item.reponse === bonne : memeReponse(item.reponse, bonne);
        if (juste) score++;
        const mono = q.type === "saisie" || q.calc || q.mono;
        return h("section", { class: "carte question " + (juste ? "juste" : "faux") },
          h("div", { class: "tete-exo" }, h("h2", null, "Question " + (n + 1)),
            h("span", { class: "etat " + (juste ? "valide" : "erreur-etat") }, juste ? "Juste" : "Faux")),
          h("p", { class: "texte" }, q.question),
          q.code ? h("pre", { class: "listing" }, q.code) : null,
          h("p", { class: "etiquette" }, "Réponse donnée"),
          h("p", { class: mono ? "valeur mono" : "valeur" }, item.reponse),
          juste ? null : [h("p", { class: "etiquette" }, "Bonne réponse"), h("p", { class: mono ? "valeur mono" : "valeur" }, bonne)],
          juste || !q.explication ? null : h("p", { class: "explication" }, q.explication));
      });

      const reussi = score >= SEUIL;
      if (reussi && i === p.niveau && !PROF) {
        p.niveau = i + 1;
        ecrire();
      }
      const suivant = i + 1 < COURS.length ? COURS[i + 1] : null;
      corps.replaceChildren.apply(corps, [
        h("section", { class: "carte centre bilan-test " + (reussi ? "succes" : "echec") },
          h("p", { class: "score" }, score + " / " + NB_QUESTIONS),
          h("p", { class: "verdict" }, reussi ? "Compétence validée." : "Compétence non validée."),
          h("div", { class: "actions centre" },
            reussi && suivant ? h("a", { class: "bouton", href: "#/c/" + suivant.id }, "Compétence suivante") : null,
            reussi && !suivant ? h("a", { class: "bouton", href: "#/" }, "Retour aux compétences") : null,
            h("button", { type: "button", class: "bouton" + (reussi ? " clair" : ""), onclick: passer }, "Refaire le test"),
            reussi ? null : h("a", { class: "bouton clair", href: "#/c/" + c.id + "/exemples" }, "Revoir les exemples")))
      ].concat(blocs));
      window.scrollTo(0, 0);
    }

    accueilTest();
  }

  /* ------------------------------------------------------------------
     Navigation
  ------------------------------------------------------------------ */
  function rendre() {
    const p = profil();
    if (!p) { vueConnexion(); return; }
    zoneEleve.hidden = false;
    zoneEleve.textContent = p.prenom;
    zoneEleve.disabled = PROF;
    const m = location.hash.match(/^#\/c\/([\w-]+)(?:\/(\w+))?$/);
    if (m) {
      const i = COURS.findIndex(function (c) { return c.id === m[1]; });
      if (i >= 0 && i <= p.niveau) {
        vueCompetence(i, m[2] || "exemples");
        window.scrollTo(0, 0);
        return;
      }
    }
    vueAccueil();
    window.scrollTo(0, 0);
  }

  zoneEleve.addEventListener("click", ouvrirProfil);
  window.addEventListener("hashchange", rendre);
  rendre();

  /* ------------------------------------------------------------------
     Contrôle du contenu (à lancer depuis la console du navigateur)
  ------------------------------------------------------------------ */
  window.verifierContenu = async function () {
    const anomalies = [];
    const sorties = [];
    for (const c of COURS) {
      for (const ex of c.exemples) {
        const r = await executer(ex.code, ex.entrees || [], true);
        sorties.push(c.id + " / " + ex.titre + " -> " + JSON.stringify(r.sortie) + (r.erreur ? " ERREUR " + r.erreur.message : ""));
        if (!!r.erreur !== !!ex.erreurAttendue || r.attente != null) anomalies.push("Exemple " + c.id + " / " + ex.titre + " : " + JSON.stringify(r));
      }
      [1, 2, 3].forEach(function (n) {
        const k = c.supplements.filter(function (x) { return x.e === n; }).length;
        if (k !== 10) anomalies.push("Supplémentaires " + c.id + " niveau " + n + " : " + k + " exercices");
      });
      const ids = c.exercices.concat(c.supplements).map(function (x) { return x.id; });
      if (new Set(ids).size !== ids.length) anomalies.push("Identifiants en double : " + c.id);
      for (const exo of c.exercices.concat(c.supplements)) {
        const s = await verifier(exo, exo.solution);
        if (!s.ok) anomalies.push("Solution refusée : " + exo.id + " " + JSON.stringify(s));
        for (const t of exo.tests) {
          const r = await executer(exo.solution, t.entrees || [], false);
          if (/\d\.\d{6,}/.test(r.sortie)) anomalies.push("Décimales longues : " + exo.id + " " + JSON.stringify(r.sortie));
        }
        const d = await verifier(exo, exo.depart);
        const requisDepart = (exo.requis || []).every(function (q) { return q.motif.test(exo.depart.replace(/#.*$/gm, "")); });
        if (d.ok && requisDepart) anomalies.push("Code de départ accepté : " + exo.id);
        for (const q of exo.requis || []) {
          if (!q.motif.test(exo.solution)) anomalies.push("Motif requis absent de la solution : " + exo.id);
        }
      }
      if (c.test.length < NB_QUESTIONS) anomalies.push("Pas assez de questions : " + c.id);
      for (const q of c.test) {
        if (q.type === "qcm" && new Set(q.choix).size !== q.choix.length) anomalies.push("Choix en double : " + c.id + " / " + q.question);
        if (!q.calc) continue;
        const r = await executer(q.code, q.entrees || [], false);
        const obtenu = r.sortie.trim().split(/\s+/).join(" ");
        const attendu = q.type === "qcm" ? q.choix[0] : q.reponse;
        if (r.erreur || obtenu !== attendu) anomalies.push("Réponse de test fausse : " + c.id + " / " + q.code + " -> " + obtenu + " (prévu " + attendu + ")");
      }
    }
    const supplements = COURS.reduce(function (t, c) { return t + c.supplements.length; }, 0);
    return { anomalies: anomalies, sorties: sorties, supplements: supplements };
  };
})();
