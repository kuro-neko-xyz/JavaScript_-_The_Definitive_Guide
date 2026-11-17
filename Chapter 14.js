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
