$(document).ready(function() {

    const sportsNavbar = `
    <nav class="navbar navbar-expand-lg navbar-dark custom-sports-nav py-3">
        <div class="container">
            <a class="navbar-brand font-weight-bold" href="index.html">🏆 MUNDIAL 2026</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sportsNavContent">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="sportsNavContent">
                <div class="navbar-nav ms-auto gap-2">
                    <a class="nav-link px-3" href="index.html">INICIO</a>
                    <a class="nav-link px-3" href="grupos.html">GRUPOS</a>
                    <a class="nav-link px-3" href="estadios.html">ESTADIOS</a>
                    <a class="nav-link px-3" href="top.html">TOP JUGADORES</a>
                    <a class="nav-link px-3 btn-nav-anuncios" href="anuncios.html">📢 ANUNCIOS</a>
                </div>
            </div>
        </div>
    </nav>
    `;

    if ($("#dynamic-nav").length) {
        $("#dynamic-nav").html(sportsNavbar);
    }

    const currentFile = window.location.pathname.split("/").pop();
    $('.navbar-nav a').each(function() {
        if ($(this).attr('href') === currentFile || (currentFile === '' && $(this).attr('href') === 'index.html')) {
            $(this).addClass('active-sports-link');
        }
    });

    $(".content-fade").hide().fadeIn(1000);

});



    $(".btn-stadium-filter").click(function() {
        $(".btn-stadium-filter").removeClass("active");
        $(this).addClass("active");
        
        const countryFilter = $(this).attr("data-filter");
        
        $(".stadium-box").each(function() {
            const box = $(this);
            if (countryFilter === "all" || box.attr("data-country") === countryFilter) {
                box.fadeIn(300);
            } else {
                box.fadeOut(300); 
            }
        });
    });

   
    $(".btn-toggle-stats").click(function() {
        const statsBox = $(this).next(".player-stats-box");
        
        statsBox.slideToggle(300);
        
        if ($(this).text().includes("Ver")) {
            $(this).text("📊 Ocultar Rendimiento");
            $(this).css({"background-color": "#10b981", "color": "#0f172a", "border-color": "#10b981"});
        } else {
            $(this).text("📊 Ver Rendimiento Proyectado");
            $(this).css({"background-color": "transparent", "color": "#0f172a", "border-color": "#0f172a"});
        }
    });

    // ===================================================
    // 7. VALIDACIÓN E INTERACTIVIDAD DE FORMULARIO (JQUERY)
    // ===================================================
    $("#sports-signup-form").submit(function(event) {
        // Detener el envío tradicional para procesarlo con JS
        event.preventDefault();

        // Obtener valores escritos por el usuario
        const name = $("#userName").val().trim();
        const email = $("#userEmail").val().trim();
        const team = $("#favoriteTeam").val();

        // Validación simple: Si algo falta, mandar alerta clásica
        if (name === "" || email === "" || !team) {
            alert("⚠️ Por favor, llena todos los campos antes de enviar.");
            return;
        }

        // Si todo está correcto, ocultar el formulario suavemente
        $("#sports-signup-form").slideUp(400, function() {
            // Mostrar el letrero de éxito con un efecto Fade
            $("#form-success-msg").fadeIn(400);
        });
    });