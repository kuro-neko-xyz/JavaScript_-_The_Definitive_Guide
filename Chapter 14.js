console.log("---");
console.log("1. Property Descriptors");

const obj_1 = { x: 1 };
const propertyDescriptor_1 = Object.getOwnPropertyDescriptor(obj_1, "x");

console.log(propertyDescriptor_1);

const random_1 = {
  get octet() {
    return Math.floor(Math.random() * 256);
  },
};

const anotherPropertyDescriptor_1 = Object.getOwnPropertyDescriptor(
  random_1,
  "octet",
);

console.log(anotherPropertyDescriptor_1);

console.log(Object.getOwnPropertyDescriptor({}, "toString"));

console.log("---");
console.log("2. Defining Properties' Attributes");

const obj_2 = {};

Object.defineProperty(obj_2, "x", {
  value: 1,
  writable: true,
  enumerable: false,
  configurable: true,
});

console.log(obj_2.x);
console.log(Object.keys(obj_2));

obj_2.x = 2;

console.log(obj_2.x);

Object.defineProperty(obj_2, "x", {
  writable: false,
});

obj_2.x = 3;

console.log(obj_2.x);

Object.defineProperty(obj_2, "x", { value: 3 });

console.log(obj_2.x);

Object.defineProperty(obj_2, "x", {
  get() {
    return 0;
  },
});

console.log(obj_2.x);
console.log(Object.getOwnPropertyDescriptor(obj_2, "x"));

Object.defineProperty(obj_2, "x", {
  value: 0,
});

console.log(obj_2.x);
console.log(Object.getOwnPropertyDescriptor(obj_2, "x"));

console.log("---");
console.log("3. Defining Multiple Properties");

const obj_3 = {};

const obj_copy_3 = Object.defineProperties(obj_3, {
  x: { value: 1, writable: true, enumerable: true, configurable: true },
  y: { value: 1, writable: true, enumerable: true, configurable: true },
  r: {
    get() {
      return Math.sqrt(this.x ** 2 + this.y ** 2);
    },
    enumerable: true,
    configurable: true,
  },
});

console.log(obj_3.r);
console.log(obj_3 === obj_copy_3);

console.log("---");
console.log("4. Copying Property Descriptors");

Object.defineProperty(Object, "assignDescriptors", {
  writable: true,
  enumerable: false,
  configurable: true,
  value(target, ...sources) {
    for (let source of sources) {
      for (let name of Object.getOwnPropertyNames(source)) {
        let descriptor = Object.getOwnPropertyDescriptor(source, name);
        Object.defineProperty(target, name, descriptor);
      }

      for (let symbol of Object.getOwnPropertySymbols(source)) {
        let descriptor = Object.getOwnPropertyDescriptor(source, symbol);
        Object.defineProperty(target, symbol, descriptor);
      }
    }

    return target;
  },
});

let o_4 = {
  c: 1,
  get count() {
    return this.c++;
  },
};

let p_4 = Object.assign({}, o_4);
let q_4 = Object.assignDescriptors({}, o_4);

console.log(p_4.count);
console.log(p_4.count);
console.log(q_4.count);
console.log(q_4.count);

console.log("---");
console.log("5. Object Extensibility");

const o_5 = Object.create(Object);

console.log(Object.isExtensible(o_5));

Object.preventExtensions(o_5);

console.log(Object.isExtensible(o_5));

console.log("---");
console.log("6. Seal and Freeze Objects");

const o_6 = {
  get value() {
    return this.v;
  },
  set value(va) {
    console.log("Setted");
    this.v = va;
  },
};

o_6.value = 10;
console.log(o_6.value);

Object.freeze(o_6);

o_6.value = 20;
console.log(o_6.value);
