const cipher = {
  // Función para BLOQUEAR (Cifrar)
  encode: function(offset, string) {
    // Verificacion de datos
    if (!string || !offset) return "";

    let resultado = "";
    // offset debe ser numero entero
    offset = parseInt(offset);

    // Recorremos cada letra del mensaje confidencial
    for (let i = 0; i < string.length; i++) {
      // Se obtiene codigo ASCII
      let codigoAscii = string.charCodeAt(i);

      // Verificamos si es una letra Mayúscula (A=65, Z=90)
      if (codigoAscii >= 65 && codigoAscii <= 90) {
        
        // FÓRMULA DEL CIFRADO CÉSAR:
        // (Letra - 65 + offset) % 26 + 65
        let nuevoCodigo = ((codigoAscii - 65 + offset) % 26) + 65;
        
        // Convertimos el nuevo código numérico a letra y lo guardamos
        resultado += String.fromCharCode(nuevoCodigo);
      
      } else {
        resultado += string[i];
      }
    }
    return resultado;
  },

  // Función para DESBLOQUEAR (Descifrar)
  decode: function(offset, string) {
    if (!string || !offset) return "";
    
    let resultado = "";
    offset = parseInt(offset);

    for (let i = 0; i < string.length; i++) {
      let codigoAscii = string.charCodeAt(i);

      if (codigoAscii >= 65 && codigoAscii <= 90) {
        
        // FÓRMULA INVERSA:
        // Restamos el offset en lugar de sumarlo.
        // NOTA: En JS, el módulo de un número negativo puede dar negativo.
        // Usamos la fórmula: ((x - 65 - n) % 26 + 26) % 26 + 65
        // El "+ 26" extra asegura que el resultado antes del módulo final sea positivo.
        let nuevoCodigo = ((codigoAscii - 65 - offset) % 26 + 26) % 26 + 65;
        
        resultado += String.fromCharCode(nuevoCodigo);
      
      } else {
        resultado += string[i];
      }
    }
    return resultado;
  }
};

export default cipher;