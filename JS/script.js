const hojaOscuro = document.getElementById("hoja-oscuro");
const btnTema = document.getElementById("btn-tema");

if (localStorage.getItem("tema") === "oscuro") {
    hojaOscuro.disabled = false;
    btnTema.textContent = "☀️";
}

btnTema.addEventListener("click", () => {
    hojaOscuro.disabled = !hojaOscuro.disabled;
    const esOscuro = !hojaOscuro.disabled;
    btnTema.textContent = esOscuro ? "☀️" : "🌙";
    localStorage.setItem("tema", esOscuro ? "oscuro" : "claro");
});