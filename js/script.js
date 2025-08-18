// seleção de elementos
const generatePasswordBtn = document.querySelector("#generate-password");
const generatedPasswordElement = document.querySelector("#generated-pasword");

// funções
// letras, números e símbolos
const getLetterLowerCase = () => {
  // gerando letras aleatórios * 26 -> 26 = letras do alfabeto
  // Math.floor(Math.random() * 26) + 97 -> 97 = letras minúsculas ASCII
  return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
};

const getLetterUpperCase = () => {
  // Math.floor(Math.random() * 26) + 97 -> 97 = letras maiúsculas ASCII
  return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
};

const getNumber = () => {
  // gerando números aleatórios * 10 -> 10 = números de 0 a 9
  return Math.floor(Math.random() * 10).toString();
};

const getSymbol = () => {
  const symbols = "!@#$%¨&*()_-+=`{}~^,.;/[]?°ºª|";

  // aleatorizando os símbolos de acordo com a sua quantidade
  return symbols[Math.floor(Math.random() * symbols.length)];
};

console.log(getLetterLowerCase());
console.log(getLetterUpperCase());
console.log(getNumber());
console.log(getSymbol());

// eventos
generatePasswordBtn.addEventListener("click", () => {
  console.log("teste do botão");
});
