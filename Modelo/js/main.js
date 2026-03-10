const form = document.querySelector('form');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    console.log('Evento previnid.')
    setResultado('Ola Mundo!');
}) 

function setResultado(msg){
    const resultado = Document.querySelector('#resultado');
    resultado.innerHTML = `<p>${msg}<p>`;
}