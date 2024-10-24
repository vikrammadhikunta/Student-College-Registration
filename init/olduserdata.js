const { faker } = require('@faker-js/faker');

let randomUser = () => {
  return [
    faker.string.uuid(),         // Generate a random UUID
    faker.internet.email(),        // Generate a random email
    faker.internet.password(),
  ];
}

data = [];

for(let i =  0 ; i < 10 ;i++){
    data.push(randomUser());
}
console.log(data);

module.exports = data;

  