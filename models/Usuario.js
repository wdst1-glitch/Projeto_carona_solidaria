const { DataTypes } = require('sequelize')
const sequelize = require('../database')
const { gerarHash } = require('../senha')

const Usuario = sequelize.define('Usuario', {
    nome: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
    idade: { type: DataTypes.INTEGER, allowNull: false, validate: { isInt: true, min: 1 } },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    telefone: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
    tipo: { type: DataTypes.STRING, allowNull: false, validate: { isIn: [['Passageiro', 'Motorista']] } },
    senha: { type: DataTypes.STRING, allowNull: false, validate: { len: [6, 100] } }
})

Usuario.beforeSave(usuario => {
    if (usuario.changed('senha')) usuario.senha = gerarHash(String(usuario.senha))
})

// A senha nunca aparece nas respostas da API
Usuario.prototype.toJSON = function () {
    const { senha, ...dados } = this.get()
    return dados
}

module.exports = Usuario
