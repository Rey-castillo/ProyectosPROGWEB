$(document).ready(function () {
    // Saludo con alerta
    $("#btn1").on("click", function () {
        alert("Hola " + ($("#saludoNombre").val() || "visitante"));
    });

    // Saludo dentro de la página
    $("#btn2").on("click", function () {
        $("#mensaje").text("Hola " + ($("#saludoNombre").val() || "visitante"));
    });

    // Validación del formulario
    $("#form1").validate({
        rules: {
            nombre: { required: true },
            edad: { required: true, digits: true, range: [1, 120] }
        },
        submitHandler: function (form) {
            alert("Formulario válido. ¡Gracias, " + $("#nombre").val() + "!");
        }
    });
});
