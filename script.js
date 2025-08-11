function cadastrar() {
    // Captura os valores
    const dados = {
        nome: document.getElementById('nome').value,
        sobrenome: document.getElementById('sobrenome').value,
        nascimento: document.getElementById('nascimento').value,
        rg: document.getElementById('rg').value,
        cpf: document.getElementById('cpf').value,
        nacionalidade: document.getElementById('nacionalidade').value,
        naturalidade: document.getElementById('naturalidade').value,
        possuiCarro: document.getElementById('possuiCarro').value,
        tipoCarro: document.getElementById('tipoCarro').value,
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        ano: document.getElementById('ano').value
    };

    // Mostra no console
    console.log("Formulário em JSON:", JSON.stringify(dados, null, 2));

    
}

