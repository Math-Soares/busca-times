const searchButton = document.getElementById("searchButton")
const searchInput = document.getElementById("searchInput")
const teamCard = document.getElementById("teamCard")

async function buscarTime(teamName) {
    let url = `https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${teamName}`

    try {
        const response = await fetch(url);

        if (!response.ok) {
            exibirErro('Erro na requisição. Por favor, tente novamente.');
            return;
        }

        const data = await response.json();

        const time = data.teams?.[0]
        if (!time) {
            exibirErro('Time não encontrado. Por favor, verifique o nome e tente novamente.');
            return;
        }

        exibirDadosTime(time)
    } catch (error) {
        exibirErro('Ocorreu um erro ao buscar o time. Por favor, tente novamente.');
    }
}

function exibirErro(mensagem) {
    teamCard.innerHTML = `<p class="error-message">${mensagem}</p>`;
}

function exibirDadosTime(dadosTime) {
    teamCard.innerHTML = `
        <div class="team-header">
            <div class="logo-container">
                <img
                    id="teamLogo"
                    src="${dadosTime.strBadge}"
                    alt="Escudo do Time"
                />
            </div>
            <div class="title-container">
                <h2 id="teamName">${dadosTime.strTeamAlternate || dadosTime.strTeam}</h2>
                <span id="teamCountry" class="badge">${dadosTime.strCountry}</span>
            </div>
        </div>

        <div class="team-info">
            <h3>Informações do Clube</h3>
            <ul class="info-list">
                <li>
                    <strong>📅 Fundação:</strong>
                    <span id="teamFounded">${dadosTime.intFormedYear}</span>
                </li>
                <li>
                    <strong>🏟️ Estádio:</strong>
                    <span id="teamStadium">${dadosTime.strStadium}</span>
                </li>
                <li>
                    <strong>👥 Capacidade:</strong>
                    <span id="teamCapacity">${parseInt(dadosTime.intStadiumCapacity).toLocaleString('pt-BR')} espectadores</span>
                </li>
                <li>
                    <strong>📍 Cidade:</strong>
                    <span id="teamCity">${dadosTime.strLocation}</span>
                </li>
            </ul>
        </div>
    `;
}

searchButton.addEventListener('click', () => {
    teamName = searchInput.value.trim()

    if(teamName) {
        buscarTime(teamName)
    } else {
        alert('Por favor, insira o nome do time.')
    }
});