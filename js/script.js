// Cria uma variável para o botão Gerar
const button = document.getElementById('generate');

// Inicia a função para o evento ao clicar no botão Gerar
button.addEventListener('click', function() {
    
    // Cria a variável "min" para obter o valor mínimo inserido
    const min = parseInt(document.getElementById('min').value);

    // Cria a variável "max" para obter o valor máximo inserido
    const max = parseInt(document.getElementById('max').value);

    // Cria uma espécie de cálculo para gerar números aleatórios
    let result = Math.floor(Math.random() * (max - min + 1)) + min;

    // Trata caso algum dos campos não tenha um número inserido
    if (isNaN(result)) {
        result = 'Valor inválido!'
    }

    // Exibe o resultado no span dentro do HTML
    document.querySelector('#result > span').textContent = result;
});