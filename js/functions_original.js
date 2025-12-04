function cargarSelects(){
            const selects = document.getElementsByTagName("select");
            for ( let i = 0; i<selects.length; i++){
                for(let j =0; j<25; j++){
                    const option = document.createElement("option");
                    option.value = j;
                    option.textContent = j;
                    selects[i].appendChild(option);
                }
            }
        }

        function convertirMayus(textarea){
            textarea.value = textarea.value.toUpperCase();
        }
        // Permitir solo letras de la A-Z alfabeto ingles, espacio " ", enter(salto de renglon), backspace (Eliminar).
        function validarContenido(event){
            const keyCode = event.keyCode || event.which;
            const tecla = String.fromCharCode(keyCode); 
            if (!/^[A-Z]$/.test(tecla) && keyCode !== 32 && keyCode !== 13 && keyCode !== 8){
                event.preventDefault();
            }
        }

        function encriptar(texto = null){
             var mensaje = texto ?? document.getElementById("txtAreaEncript").value;
            var salida = "";
            var k = 1;
            for (let i = 0; i<mensaje.length ;i++){
                if (mensaje.charCodeAt(i) !== 32 && mensaje.charCodeAt(i) !== 13){

                    var letra = mensaje.charCodeAt(i);
                    var movimiento = parseInt(document.getElementById("key"+ k++).value);

                    if ((letra + movimiento) > 90) salida += String.fromCharCode(letra + movimiento - 26);
                    else salida += String.fromCharCode(letra + movimiento);
                    
                    if (k == 7) k = 1;
                }
                else salida += String.fromCharCode(mensaje.charCodeAt(i));
            }
            document.getElementById("txtAreaEncripted").value = salida;
        }

        function ejemplo(){
            document.getElementById("txtAreaEncript").value = "HOLA GENTE DE YUTU";
            document.getElementById("key1").value = "10";
            document.getElementById("key2").value = "4";
            document.getElementById("key3").value = "6";
            document.getElementById("key4").value = "13";
            document.getElementById("key5").value = "1";
            document.getElementById("key6").value = "9";

        }

        function guardar(){
            const textarea = document.getElementById('txtAreaEncripted');
            const textToSave = textarea.value;
            const filename = 'mensaje_encriptado.txt';

            // Create a Blob object
            const blob = new Blob([textToSave], { type: 'text/plain' });

            // Create a URL for the Blob
            const url = URL.createObjectURL(blob);

            // Create a temporary link element
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;

            // Append the link to the body (not visible)
            document.body.appendChild(a);

            // Programmatically click the link to trigger download
            a.click();

            // Clean up: remove the link and revoke the URL
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

        }

        function guardarKeys(){
            const keys = `${document.getElementById("key1").value}
${document.getElementById("key2").value}
${document.getElementById("key3").value}
${document.getElementById("key4").value}
${document.getElementById("key5").value}
${document.getElementById("key6").value}`;

            
            const textToSave = keys;
            const filename = 'keys.txt';
            // Create a Blob object
            const blob = new Blob([textToSave], { type: 'text/plain' });

            // Create a URL for the Blob
            const url = URL.createObjectURL(blob);

            // Create a temporary link element
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;

            // Append the link to the body (not visible)
            document.body.appendChild(a);

            // Programmatically click the link to trigger download
            a.click();

            // Clean up: remove the link and revoke the URL
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
                            
        }


        function desencriptar() {

    // 1. Texto ORIGINAL del ejemplo
    const original = "HOLA A TODOS POR ALLA";

    // 2. Llaves usadas para encriptar
    const keys = [10, 4, 6, 13, 1, 9];

    // 3. HABILITAR selects, poner llave y volverlos a bloquear
    for (let i = 1; i <= 6; i++) {
        let sel = document.getElementById("key" + i);

        sel.disabled = false;        // habilitar para asignar valor
        sel.value = keys[i - 1];     // asignar llave al select
        sel.disabled = true;         // volver a bloquearlo
    }

    // 4. Encriptar el original usando las keys
    let encriptado = "";
    let k = 0;

    for (let i = 0; i < original.length; i++) {
        let code = original.charCodeAt(i);

        if (code !== 32 && code !== 13) {
            let mov = keys[k];
            let nuevo = code + mov;
            if (nuevo > 90) nuevo -= 26;

            encriptado += String.fromCharCode(nuevo);

            k++;
            if (k === 6) k = 0;
        } else {
            encriptado += original[i];
        }
    }

    // 5. Mostrar ENCRIPTADO en el textarea superior
    document.getElementById("txtAreaEncripted").value = encriptado;

    // 6. Mostrar ORIGINAL en el textarea inferior
    //document.getElementById("txtAreaEncript").value = original;
}


function miFuncionDescencriptar() {

    // 1. Tomar el mensaje ENCRIPTADO del textarea de arriba
    const mensaje = document.getElementById("txtAreaEncripted").value;

    if (!mensaje.trim()) {
        alert("No hay mensaje encriptado para descencriptar.");
        return;
    }

    // 2. Leer las keys desde los selects (aunque estén disabled)
    const keys = [];
    for (let i = 1; i <= 6; i++) {
        keys.push(parseInt(document.getElementById("key" + i).value));
    }

    // 3. Aplicar el descifrado
    let salida = "";
    let k = 0;

    for (let i = 0; i < mensaje.length; i++) {
        let code = mensaje.charCodeAt(i);

        if (code !== 32 && code !== 13) { // No es espacio o salto

            let mov = keys[k];
            let nuevo = code - mov;

            if (nuevo < 65) nuevo += 26;

            salida += String.fromCharCode(nuevo);

            k++;
            if (k === 6) k = 0;

        } else {
            salida += mensaje[i];   // Mantener espacios y saltos
        }
    }

    // 4. Mostrar resultado en el textarea inferior
    document.getElementById("txtAreaEncript").value = salida;
}

function descargarAmbos() {

    const encriptado = document.getElementById("txtAreaEncripted").value;
    const original = document.getElementById("txtAreaEncript").value;

    const contenido = 
`===== MENSAJE ENCRIPTADO =====
${encriptado}

===== MENSAJE ORIGINAL =====
${original}
`;

    const blob = new Blob([contenido], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "mensajes.txt";
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}



