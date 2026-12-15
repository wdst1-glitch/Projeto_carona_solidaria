const lista = document.querySelector('.lista')
const formulario = '../../formulario/index.html'

document.getElementById('botao').addEventListener('click', () => location.href = formulario)

function botao(texto, acao, classe = '') {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'btn ' + classe
    b.textContent = texto
    b.addEventListener('click', acao)
    return b
}

async function carregar() {
    const usuarios = await (await fetch('/usuarios')).json()
    lista.replaceChildren()
    if (!usuarios.length) lista.textContent = 'Ninguém cadastrado. Clique em Adicionar.'

    for (const u of usuarios) {
        const item = document.createElement('li')
        item.className = 'item'
        const nome = document.createElement('p')
        nome.textContent = `${u.nome} (${u.tipo})`

        item.append(
            nome,
            botao('Trocar tipo', async () => {
                await fetch('/usuarios/' + u.id, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ tipo: u.tipo === 'Motorista' ? 'Passageiro' : 'Motorista' })
                })
                carregar()
            }),
            botao('Editar', () => location.href = `${formulario}?id=${u.id}`),
            botao('Deletar', async () => {
                if (!confirm(`Deletar ${u.nome}?`)) return
                await fetch('/usuarios/' + u.id, { method: 'DELETE' })
                carregar()
            }, 'perigo')
        )
        lista.append(item)
    }
}

carregar()
