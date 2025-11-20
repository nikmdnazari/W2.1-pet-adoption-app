const pets = [];

function addPet() {
  const name = prompt("Enter your pet's name: ");
  const type = prompt('Enter the type of pet you have: ');
  const age = prompt("Enter your pet's age: ");

  const pet = {
    name: name,
    type: type,
    age: age,
  };

  pets.push(pet);
  alert('Pet has been added!');
}

function viewPets() {
  petList = 'List of pets: \n';

  for (pet of pets) {
    petList += `${pet.name} (${pet.type}) - ${pet.age} years old \n`;
  }

  alert(petList);
}
