class CalculadoraIMC {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  calcularIMC() {
    return this.peso / (this.altura * this.altura);
  }

  obtenerCategoria(imc) {
    if (imc < 18.5) {
      return {
        categoria: "Bajo peso",
        mensaje: "Necesitas mejorar tu alimentación",
      };
    } else if (imc >= 18.5 && imc < 25) {
      return {
        categoria: "Peso normal",
        mensaje: "¡Excelente! Estás en tu peso ideal",
      };
    } else if (imc >= 25 && imc < 30) {
      return {
        categoria: "Sobrepeso",
        mensaje: "Cuida tu alimentación y haz más ejercicio",
      };
    } else {
      return {
        categoria: "Obesidad",
        mensaje: "Consulta a un profesional de la salud",
      };
    }
  }
}


document.getElementById("calcular").addEventListener("click", () => {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultadoDiv = document.getElementById("resultado");

  
  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultadoDiv.innerHTML = "Ingresa valores válidos para peso y altura.";
    return;
  }

  
  const imcCalc = new CalculadoraIMC(peso, altura);
  const imc = imcCalc.calcularIMC().toFixed(2);
  const info = imcCalc.obtenerCategoria(imc);

  
  resultadoDiv.innerHTML = `
    <p>Tu IMC es: <strong>${imc}</strong></p>
    <p>Categoría: <strong>${info.categoria}</strong></p>
    <p>${info.mensaje}</p>
  `;
});
