const {Sequelize} = require('sequelize');
module.exports = new Sequelize('node_crashcourse', 'root', '',{

host: 'localhost',
dialet: 'mysql'

});