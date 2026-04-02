class User {
  constructor({ name, age, followers }) {
    this.name = name;
    this.age = age;
    this.followers = followers;
  }

  getInfo() {
    console.log(`User ${this.name} is ${this.age} years old and has ${this.followers} followers`);
  }
}

const mango2 = new User({
  name: 'Mango',
  age: 2,
  followers: 20,
});

mango2.getInfo();

const poly2 = new User({
  name: 'Poly',
  age: 3,
  followers: 17,
});

poly2.getInfo();