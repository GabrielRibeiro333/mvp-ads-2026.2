const botaoDeBusca = document.getElementById('buscar-btn');
const campoDeTexto = document.getElementById('cidade-input');
const caixaDeResultado = document.getElementById('resultado');
const botaoTema = document.getElementById('tema-btn');
const listaFavoritas = document.getElementById('favoritas');

let favoritas = JSON.parse(localStorage.getItem('favoritas')) || [];

botaoDeBusca.addEventListener('click', async () => {
    const cidade = campoDeTexto.value;
    
    if (cidade.trim() === '') {
        alert("Por favor, digite o nome de uma cidade.");
        return;
    }

    caixaDeResultado.innerHTML = "Buscando...";

    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cidade}&lang=pt`;
        const resposta = await fetch(url);
        
        const dados = await resposta.json();

        if (dados.error) {
            caixaDeResultado.innerHTML = `Erro: ${dados.error.message}`;
            return;
        }

        console.log("Dados da API:", dados);

        caixaDeResultado.innerHTML = `
            <h2>${dados.location.name}, ${dados.location.region}</h2>
            <p><strong>Temperatura:</strong> ${dados.current.temp_c}°C</p>
            <p><strong>Clima:</strong> ${dados.current.condition.text}</p>
            <img src="${dados.current.condition.icon}" alt="Ícone do clima">
        `;

    } catch (erro) {
        console.error(erro);
        caixaDeResultado.innerHTML = "Erro ao conectar com a API.";
    }
});

campoDeTexto.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        botaoDeBusca.click();
    }
});

botaoTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-escuro');

    if (document.body.classList.contains('modo-escuro')) {
        botaoTema.textContent = 'Modo Claro';
    } else {
        botaoTema.textContent = 'Modo Escuro';
    }
});

function mostrarFavoritas() {
    listaFavoritas.innerHTML = "";

    favoritas.forEach((nome) => {
        const botao = document.createElement('button');
        botao.textContent = nome;
        botao.addEventListener('click', () => {
            campoDeTexto.value = nome;
            botaoDeBusca.click();
        });

        const remover = document.createElement('button');
        remover.textContent = "✕";
        remover.addEventListener('click', () => {
            favoritas = favoritas.filter((cidade) => cidade !== nome);
            localStorage.setItem('favoritas', JSON.stringify(favoritas));
            mostrarFavoritas();
        });

        listaFavoritas.append(botao, remover);
    });
}

document.getElementById('favoritar-btn').addEventListener('click', () => {
    const titulo = document.querySelector('#resultado h2');

    if (titulo === null) {
        alert("Busque uma cidade antes de favoritar.");
        return;
    }

    const nome = titulo.textContent;

    if (!favoritas.includes(nome)) {
        favoritas.push(nome);
        localStorage.setItem('favoritas', JSON.stringify(favoritas));
        mostrarFavoritas();
    }
});

mostrarFavoritas();