
const person ={
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { key, name:ironmanName, age } = person;

console.log({ ironmanName, age, key });


interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string; 
};

const useContext = ({ key, name, age, rank='sin rango' }: Hero) =>{

    return{
        keyName: key,
        user: {
            name,
            age,
        },
        rank: rank
    }
}


const { keyName, user:{ name }, rank  } = useContext(person);

console.log({keyName, rank, name})