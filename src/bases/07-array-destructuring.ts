
const characterNames = ['Goku', 'Vegeta', 'Trunks']

const [,, p3 ] = characterNames;

console.log({ p3 })

const returnsArrayFn = () =>{

    return['ABC', 123] as const; //convierte los datos de retorno en fijos
}

const[ letras, numeros ] = returnsArrayFn();

console.log(letras, numeros)


//Tarea:


const useState = (p1: string)=>{

    return [
        p1,
        (p2:string)=>{
            console.log(p2)
        }
    ] as const;
};


const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta')