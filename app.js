// Botón y mensaje (tema 4)
const btn = document.querySelector('#contacto');
const status = document.querySelector('#status');

btn.addEventListener('click', (e) => {
 e.preventDefault();
 alert('¡Gracias por tu interés!');
 status.textContent = 'Te responderé muy pronto.';
});

// Habilidades desde un array (tema 6)
const skills = ['HTML', 'CSS', 'JavaScript', 'Branding'];
const ul = document.querySelector('#skills');
ul.innerHTML = skills.map(s => `<li>${s}</li>`).join('');

// Posts desde demo API (tema 9)
async function cargarPosts() {
 try {
   const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
   const posts = await res.json();
   const feed = document.querySelector('#feed');
   feed.innerHTML = posts.map(p => `
     <article class="card">
       <h3>${p.title}</h3>
       <p>${p.body}</p>
     </article>
   `).join('');
 } catch (err) {
   console.error(err);
 }
}

cargarPosts();
