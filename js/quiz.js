/* =====================================================
   Fichier JavaScript du quiz (chapitre 4)
   ===================================================== */

// Les bonnes réponses : a, b ou c pour chaque question
var bonnesReponses = ["a", "b", "c", "b", "b", "a", "c", "b", "b", "a", "a", "b"];

// Le texte des bonnes réponses, affiché à la fin
var textesReponses = [
    "HyperText Markup Language",
    "La balise &lt;a&gt;",
    "La balise &lt;img&gt;",
    "Mettre en forme la page",
    "Le sélecteur #nom",
    "Le sélecteur .nom",
    "JavaScript",
    "La propriété color",
    "La propriété padding",
    "Dans la balise &lt;head&gt;",
    "La fonction alert()",
    "L'opérateur =="
];

// Cette fonction est appelée quand on clique sur le bouton de validation
function verifierQuiz() {

    var form = document.getElementById("formQuiz");
    var note = 0;
    var i;
    var j;

    // On parcourt les 12 questions
    for (i = 0; i < bonnesReponses.length; i++) {

        // Le groupe de boutons radio de la question i+1
        var groupe = form["q" + (i + 1)];
        var choixDonne = "";

        // On cherche le bouton radio qui est coché
        for (j = 0; j < groupe.length; j++) {
            if (groupe[j].checked == true) {
                choixDonne = groupe[j].value;
            }
        }

        // Si aucune réponse n'est choisie, on arrête le quiz
        if (choixDonne == "") {
            alert("Vous avez oublié de répondre à la question " + (i + 1) + ".");
            return false;
        }

        // Si la réponse est correcte, on ajoute un point
        if (choixDonne == bonnesReponses[i]) {
            note = note + 1;
        }
    }

    // Calcul de la note sur 20
    var noteSur20 = Math.round(note * 20 / bonnesReponses.length);
    var texte = "";

    texte = texte + "<h3>Votre note : " + noteSur20 + " / 20</h3>";
    texte = texte + "<p>Vous avez " + note + " bonne(s) réponse(s) sur " + bonnesReponses.length + ".</p>";
    texte = texte + "<p><strong>Liste des réponses correctes :</strong></p>";
    texte = texte + "<ol>";

    for (i = 0; i < textesReponses.length; i++) {
        texte = texte + "<li>Question " + (i + 1) + " : " + textesReponses[i] + "</li>";
    }

    texte = texte + "</ol>";

    // On affiche le résultat dans la zone prévue
    var zone = document.getElementById("resultat");
    zone.innerHTML = texte;
    zone.style.display = "block";

    return false;
}

// Cette fonction efface le résultat quand on clique sur "Effacer"
function recommencer() {
    var zone = document.getElementById("resultat");
    zone.innerHTML = "";
    zone.style.display = "none";
}
