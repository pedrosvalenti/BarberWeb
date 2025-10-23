const bcrypt = require('bcryptjs');
const pw = 'senha123';
bcrypt.hash(pw, 10).then(h => console.log(h));