document.getElementById('caixa').addEventListener('submit', async evento => {
    evento.preventDefault()
    const resposta = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: document.getElementById('email').value,
            senha: document.getElementById('senha').value
        })
    })
    if (!resposta.ok) return alert((await resposta.json()).erro)
    window.location.href = '../dashboard/index.html'
})
