console.log("hola mundo");
/* declaramos el id*/
const btnArriba = document.getElementById('irArriba');
/*agregamos el click*/
btnArriba.addEventListener('click', function (event) {
    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
