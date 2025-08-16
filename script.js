const person = {
  name: "medo",
  age: 20,
  gender: "Male",
  nationality: "Egyptian",
  sayHello: function() {
    return `Hi, my name is ${this.name}, I am ${this.age} years old.`;
  }
};

const student = Object.create(person);
student.name = "moghamed sayed";
student.age = 20;
student.university = "Helwan University";
student.major = " Science";
student.study = function() {
  return `${this.name} is studying ${this.major} at ${this.university}.`;
};

const doctor = Object.create(person);
doctor.name = "Dr.mohmoud";
doctor.age = 27;
doctor.specialization = "math";
doctor.hospital = "helwan";
doctor.treat = function() {
  return `${this.name} works as a ${this.specialization} at ${this.hospital}.`;
};

console.log(person.sayHello());
console.log(student.sayHello());
console.log(student.study());
console.log(doctor.sayHello());
console.log(doctor.treat());

function findMinMax(arr = []) {
  if (arr.length === 0) {
    return "Array is empty!";
  }
  let min = Math.min(...arr);
  let max = Math.max(...arr);
  return { min, max };
}

console.log(findMinMax([4, 6, 2, 3, 10]));
console.log(findMinMax([15, 8, 22, -5, 0]));
console.log(findMinMax());
