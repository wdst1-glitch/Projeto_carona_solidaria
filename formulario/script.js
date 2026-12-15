const form = document.getElementById('form')
const id = new URLSearchParams(location.search).get('id')

async function carregar() {
    const resposta = await fetch('/usuarios/' + id)
    if (!resposta.ok) return alert('Usuário não encontrado')
    const usuario = await resposta.json()
    for (const campo of ['nome', 'idade', 'email', 'telefone', 'tipo']) {
        form.elements[campo].value = usuario[campo]
    }
}

if (id) {
    document.getElementById('pagina').textContent = 'Editar cadastro'
    carregar()
}

form.addEventListener('submit', async evento => {
    evento.preventDefault()
    const resposta = await fetch(id ? '/usuarios/' + id : '/usuarios', {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
    })
    if (!resposta.ok) return alert((await resposta.json()).erro)
    location.href = '../CampTaxi/dashboard/index.html'
})
