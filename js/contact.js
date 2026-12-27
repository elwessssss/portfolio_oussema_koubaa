/* =====================================================
   Fichier JavaScript du formulaire de contact (chapitre 4)
   ===================================================== */

function verifierContact() {

    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var sujet = document.getElementById("sujet").value;
    var message = document.getElementById("message").value;

    // Le nom doit être rempli
    if (nom == "") {
        alert("Veuillez saisir votre nom et votre prénom.");
        document.getElementById("nom").focus();
        return false;
    }

    // L'email doit contenir un @ et un point
    if (email == "") {
        alert("Veuillez saisir votre adresse email.");
        document.getElementById("email").focus();
        return false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Votre adresse email n'est pas valide. Elle doit contenir un @ et un point.");
        document.getElementById("email").focus();
        return false;
    }

    // Un sujet doit être choisi dans la liste
    if (sujet == "") {
        alert("Veuillez choisir le sujet de votre message.");
        document.getElementById("sujet").focus();
        return false;
    }

    // Le message doit contenir au moins 10 caractères
    if (message.length < 10) {
        alert("Votre message doit contenir au moins 10 caractères.");
        document.getElementById("message").focus();
        return false;
    }

    // Si tout est correct, on confirme et on envoie
    alert("Merci " + nom + ", votre message a été préparé. Le logiciel de messagerie va s'ouvrir.");
    return true;
}
