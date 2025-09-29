let person = {
name: "Bob",
age: 42,
job: "Developer"
};
for (let key in person) {
// 'key' is the property name, 'person[key]' is the value
console.log(`${key}: ${person[key]}`);
}

