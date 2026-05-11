// Captura o formulário do HTML através do seu ID
const formulario = document.getElementById('meu-formulario');

// Adiciona um ouvinte de evento para o momento do envio (submit)
formulario.addEventListener('submit', function(evento) {
    
    // Interrompe o envio padrão da página para que possamos validar via JavaScript
    evento.preventDefault();

    // Captura os valores digitados pelo usuário nos campos
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // 1. Validação do campo Nome: verifica se está vazio
    if (nome.trim() === '') {
        alert('Por favor, preencha o seu nome.');
        return; // Interrompe a execução aqui se houver erro
    }

    // 2. Validação do campo E-mail: verifica se está vazio ou se não contém o caractere '@' ou '.'
    if (email.trim() === '') {
        alert('Por favor, preencha o seu e-mail.');
        return;
    } else if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        alert('Por favor, insira um e-mail válido (exemplo: usuario@dominio.com).');
        return;
    }

    // 3. Validação do campo Mensagem: verifica se está vazio
    if (mensagem.trim() === '') {
        alert('Por favor, escreva uma mensagem antes de enviar.');
        return;
    }

    // SIMULAÇÃO DE ENVIO BEM-SUCEDIDO
    // Se o código chegou até aqui, significa que passou por todas as validações

    // Exibe o alerta simples de confirmação para o usuário
    alert('Mensagem enviada com sucesso! Obrigado pelo contato.');

    // Limpa todos os campos do formulário
    formulario.reset();
});