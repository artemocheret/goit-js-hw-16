class StringBuilder {
  #value;

  constructor(initialValue) {
    this.#value = initialValue;
  }

  get value() {
    return this.#value;
  }

  append(str) {
    this.#value += str;
    return this;
  }

  prepend(str) {
    this.#value = str + this.#value;
    return this;
  }

  pad(str) {
    this.append(str);
    this.prepend(str);
    return this;
  }
}

const builder = new StringBuilder(".");

builder.append("^");
console.log(builder.value);

builder.prepend("^");
console.log(builder.value);

builder.pad("=");
console.log(builder.value);
