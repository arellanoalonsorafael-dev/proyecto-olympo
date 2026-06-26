//Rafael Arellano Alonso

$(window).on("load", iniciar);

function iniciar() {
    let formularioCodigo = $("#formularioOlympo");
    formularioCodigo.on("submit", validaciones);
    
    // BOTÓN CERRAR SESIÓN
    $("#btnCerrarSesion").on("click", function() {
        sessionStorage.removeItem("tokenOlympo");
        location.reload(); // Web API nativa (se mantiene igual)
    });

    // COMPROBAR STORAGE AL INICIO
    if(sessionStorage.getItem("tokenOlympo")){
        $("#zonaLogin").addClass("oculto");
        iniciarDescarga(); // Llamo directamente a la descarga
    } 
}

function validarCodigo(){
    const PCODIGO = /^(?=[a-z]{2})(?=[^X]*X[^X]*X[^X]*$)(?=.*[0-9]$)[a-zA-Z0-9]{8}$/;
    
    let devolver = true;
    let salida = $("#panelErrores");
    let entrada = $("#claveOmega");
    
    // Limpiamos clases previas
    entrada.removeClass(); 
    
    if (PCODIGO.test(entrada.val())) {
        devolver = true;
        salida.removeClass();
        
        // Guardo el token de acceso
        sessionStorage.setItem("tokenOlympo", entrada.val());
        $("#zonaLogin").addClass("oculto");

    } else {
        salida.text("Error: código no válido");
        entrada.trigger("focus");
        entrada.addClass("error");
        devolver = false;
    }
    return devolver;
}

function validaciones(e){
    let salida = $("#panelErrores");
    salida.empty(); // Vacía el contenido interno

    if (validarCodigo()) {
        e.preventDefault();
        iniciarDescarga(); 
    } else {
        e.preventDefault();
        salida.append("<br>Algo salió mal.");
    }
}

function iniciarDescarga() {
    $("#radarCarga").removeClass("oculto").html("<img src='cargando.gif'>"); // icono de loader
    
    setTimeout(function(){ // Tiempo de carga
        
        // Sustituimos Axios por el método nativo de jQuery
        $.getJSON("olympo.json")
        .done(function(respuesta){
            // Nota: Con $.getJSON no necesitas "respuesta.data", accedes directamente al JSON
            let caja = respuesta.AgentesActivos; 
            $("#zonaDatos").removeClass("oculto");
            
            // Creo el encabezado
            let tabla = $("<table></table>");
            let fila = $("<tr></tr>");
            
            fila.append($("<th></th>").text("Alias"));
            fila.append($("<th></th>").text("Especialidad"));
            fila.append($("<th></th>").text("Misiones"));
            fila.append($("<th></th>").text("Acción"));
            
            tabla.append(fila);

            // Filtrado (usando el bucle nativo de jQuery)
            let agentesElite = [];
            $.each(caja, function(p, agente){
                if(agente.Nivel === 5){
                    agentesElite.push(agente);
                }
            });

            // Ordenación
            agentesElite.sort(function(a, b) {
                return b.Misiones - a.Misiones; 
            });

            // Creación de filas de la tabla
            $.each(agentesElite, function(i, agente){
                let otraFila = $("<tr></tr>");
                
                // Creación de botón con sus atributos en un solo paso
                let btnAccion = $("<button></button>", {
                    text: "Desclasificar",
                    type: "button",
                    class: "peligro"
                });
                
                // Evento para borrar la fila
                btnAccion.on("click", function() {
                    otraFila.remove();
                    alert(`El Agente ${agente.Alias} ha sido borrado del sistema.`);
                });

                // Ensamblaje simplificado
                otraFila.append($("<td></td>").text(agente.Alias));
                otraFila.append($("<td></td>").text(agente.Especialidad));
                otraFila.append($("<td></td>").text(agente.Misiones));
                otraFila.append($("<td></td>").append(btnAccion));
                
                tabla.append(otraFila);
            });
            
            $("#contenedorTabla").append(tabla); 
        })
        .fail(function(jqXHR, textStatus, errorThrown){
            $("#panelErrores").html("Error detectado: " + errorThrown);
        })
        .always(function(){
            $("#radarCarga").addClass("oculto");
        });
        
    }, 3000); 
}