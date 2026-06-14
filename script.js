// Espera a que se envíe el formulario
document.getElementById("formulario").addEventListener("submit", function (event) {

    // Evita que la página se recargue
    event.preventDefault();

    // Obtener las notas ingresadas
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);
    const nota4 = parseFloat(document.getElementById("nota4").value);

    // Guardar las notas en un arreglo
    const notas = [nota1, nota2, nota3, nota4];

    // Validar que todas las notas estén entre 1.0 y 7.0
    for (let i = 0; i < notas.length; i++) {
        if (isNaN(notas[i]) || notas[i] < 1 || notas[i] > 7) {
            alert("⚠️ Todas las notas deben estar entre 1.0 y 7.0.");
            return;
        }
    }

    // Calcular el promedio
    const promedio = (nota1 + nota2 + nota3 + nota4) / 4;

    // Obtener el contenedor del resultado
    const resultado = document.getElementById("resultado");

    // Mostrar el resultado según el promedio
    if (promedio >= 4.0) {

        resultado.className = "resultado aprobado";

        resultado.innerHTML = `
            <h2>✅ APROBADO</h2>
            <p>Promedio Final: <strong>${promedio.toFixed(2)}</strong></p>
        `;

    } else {

        resultado.className = "resultado reprobado";

        resultado.innerHTML = `
            <h2>❌ REPROBADO</h2>
            <p>Promedio Final: <strong>${promedio.toFixed(2)}</strong></p>
        `;
    }

});