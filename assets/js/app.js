const baseEndpoint = 'https://api.github.com';
const usersEndpoint = `${baseEndpoint}/users`;
const $name = document.querySelector('.name'); 
const $blog = document.querySelector('.blog');
const $location = document.querySelector('.location');
//se corrigen los nombres de la clase y nombres de const

async function displayUser(username) {//se agrega el async porque es funcion asíncrona
  $name.textContent = 'cargando...'; //se corrige el nombre de la variable
  const response =  await fetch(`${usersEndpoint}/${username}`); 
  console.log(data);
  $n.textContent = '${data.name}';
  $b.textContent = '${data.blog}';
  $l.textContent = '${data.location}';
}

function handleError(err) {
  console.log('OH NO!');
  console.log(err);
  n.textContent = `Algo salió mal: ${err}`
}

displayUser('stolinski').catch(handleError);