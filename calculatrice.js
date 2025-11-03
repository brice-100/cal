const ecran = document.getElementById("ecran"); // recupère l'élément html qui a d'id écran
const boutons = document.querySelectorAll("button"); // on selectionne tous les boutons de la page

 /*Pour chaque bouton, on installe un “écouteur d’événement” (addEventListener) :
Quand on clique, on exécute une fonction*/
boutons.forEach(bouton =>{
  bouton.addEventListener("click", () =>{
    const valeur = bouton.innerText; //c'est le chiffre ou texte qui s'affiche quand on clique sur le bouton
if (valeur === "C") { // si la valeur qui s'affiche est C
  ecran.value = ""; // on efface tout
}
else if (valeur === "=") { // si la valeur qui s'affiche est =
  try {
    ecran.value = eval(ecran.value); // on calcule l'expression qui est a l'écran
  } catch {
    ecran.value = "Erreur";  /*try...catch → permet d’éviter que la calculatrice plante en cas d’erreur (ex: si on écrit “2+*3”).
                              Dans ce cas, elle affiche "Erreur".*/
  }
}
else {
  ecran.value += valeur; // on ajoute le chiffre ou le signe
}
  });
});