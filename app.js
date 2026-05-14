document.getElementById('registroForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;

    const usuario = { nombre, correo };

    // Guardar en LocalStorage
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // Limpiar formulario y actualizar lista
    this.reset();
    mostrarUsuarios();
});

function mostrarUsuarios() {
    const lista = document.getElementById('listaUsuarios');
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    lista.innerHTML = usuarios.map(u => `
        <li>
            <strong>${u.nombre}</strong>
            <span>${u.correo}</span>
        </li>
    `).join('');
}

// Cargar al iniciar
mostrarUsuarios();