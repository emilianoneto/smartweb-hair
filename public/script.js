document.getElementById('formulario').addEventListener('submit', async function(e) {
    e.preventDefault();

    const dados = {
        cliente: document.getElementById('cliente').value,
        telefone: document.getElementById('telefone').value,
        servico: document.getElementById('servico').value,
        data: document.getElementById('data').value
    };

    const resposta = await fetch('/agendar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();
    alert(resultado.mensagem);
});
