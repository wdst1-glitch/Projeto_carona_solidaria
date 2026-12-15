const { randomBytes, scryptSync, timingSafeEqual } = require('crypto')

// Guarda "sal:hash", nunca a senha pura
function gerarHash(senha) {
    const sal = randomBytes(16).toString('hex')
    return sal + ':' + scryptSync(senha, sal, 64).toString('hex')
}

function conferir(senha, guardada) {
    const [sal, hash] = guardada.split(':')
    return timingSafeEqual(Buffer.from(hash, 'hex'), scryptSync(senha, sal, 64))
}

module.exports = { gerarHash, conferir }
