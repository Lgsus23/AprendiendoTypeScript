
const useState = (p1: string)=>{

    return [p1,(p2:string)=>{p2}] as const;
}


const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta')