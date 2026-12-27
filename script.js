api = axios.create({
    baseURL:  'https://viacep.com.br/ws/',
    timeout: 1000
});

function getAddressByCep(cep) {
    return api.get(`${cep}/json/`)
        .then(response => response.data)
        .catch(error => {
            console.error('Error fetching address:', error);
            throw error;
        });
}

function submitForm(event) {
    event.preventDefault();
    const cep = document.getElementById('cep').value;

    getAddressByCep(cep)
        .then(address => {
            console.log('Address fetched:', address);
            street = address.logradouro;
            neighborhood = address.bairro;
            city = address.localidade;
            state = address.uf;
    
            document.getElementById('ruaText').textContent = street;
            document.getElementById('bairroText').textContent = neighborhood;
            document.getElementById('cidadeText').textContent = city;
            document.getElementById('estadoText').textContent = state;

            document.getElementById('resultBox').style.display = 'block';
            document.getElementById('messageBox').style.display = 'none';
        })
        .catch(error => {
            console.error('Error fetching address:', error);
            document.getElementById('resultBox').style.display = 'none';
            document.getElementById('messageBox').style.display = 'block';
        });
}