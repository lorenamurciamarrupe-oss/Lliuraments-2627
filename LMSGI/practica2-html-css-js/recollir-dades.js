const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);

const nom = urlParams.get("nom");
const correu = urlParams.get("correu");

document.getElementById("resultat-nom").innerHTML = nom;
document.getElementById("resultat-correu").innerHTML = correu;
