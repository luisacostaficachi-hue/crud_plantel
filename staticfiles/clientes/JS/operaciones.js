const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const calificacion1 = Number(document.getElementById('calificacion1').value);
    const calificacion2 = Number(document.getElementById('calificacion2').value);
    const calificacion3 = Number(document.getElementById('calificacion3').value);

    const promedio = (calificacion1 + calificacion2 + calificacion3) / 3;

    let resultado;

    if (promedio >= 95) {
        resultado = 'Excelente';
    }
    else if (promedio >= 90) {
        resultado = 'Muy Bien';
    }
    else if (promedio >= 80) {
        resultado = 'Bien';
    }
    else if (promedio >= 70) {
        resultado = 'suficiente';
    }
    else {
        resultado = 'Reprobado';
    }
    alert("Estudiante: " + nombre + 
        "\nPromedio: " + promedio.toFixed(2) + 
        "\nResultado: " + resultado);

})