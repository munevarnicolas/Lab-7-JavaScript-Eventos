const formulario = document.getElementById('miFormulario');
const feed = document.getElementById('feed');

formulario.addEventListener('submit', function(e) 
{
    e.preventDefault();

    const titulo = document.getElementById('titulo').value;
    const descripcion = document.getElementById('descripcion').value;
    const imagen = document.getElementById('imagen').files[0];

    const imagenURL = URL.createObjectURL(imagen);

    const publicacion = document.createElement('div');
    publicacion.innerHTML = `
        <h3>${titulo}</h3>
        <img src="${imagenURL}" width="300">
        <p>${descripcion}</p>
        <button onclick="darLike(this)">Me gusta</button>
        <span>0 likes</span>
        <hr>
    `;

    feed.appendChild(publicacion);

    formulario.reset();
});

function darLike(boton) 
{
    const contador = boton.nextElementSibling;
    let likes = parseInt(contador.textContent);
    
    boton.style.color = 'red';
    likes = likes + 1;
    
    contador.textContent = likes + ' likes';
}