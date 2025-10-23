// test-compare.cjs
const bcrypt = require('bcryptjs');

const senhaDigitada = 'senha123'; // troque pela senha que quer testar
const hashDoBanco = '$2b$10$...cole_o_hash_aqui...';

bcrypt.compare(senhaDigitada, hashDoBanco).then(ok => {
  console.log('Senha bate com hash?', ok);
}).catch(console.error);
