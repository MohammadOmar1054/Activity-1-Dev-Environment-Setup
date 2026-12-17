const student = {
  name: "Ada Lovelace",
  course: ["Python", "Java"],
  active: true,
};

function greet(person) {
  if (person.active) {
    return `Hello, ${person.name}!`;
  } else {
    return "Inactive student";
  }
}

console.log(greet(student));
