interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address {
    zipcode: string;
    city: string;
}

const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Stark', 
    age: 45,
    address:{
        zipcode: '123123',
        city: 'New York'
    },
};



console.log(ironman);

// const spiderman = structuredClone(ironman);


// spiderman.firstName = 'Peter';
// spiderman.lastName = 'parker';
// spiderman.age = 22;
// spiderman.address.city = 'San José';

// console.log(ironman, spiderman)
