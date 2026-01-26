const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist',
  'Percy Lavon Julian: chemist',
  'Subrahmanyan Chandrasekhar: astrophysicist'
];
export default function App(){
 const itemlist =people.map(peoples =><li>{peoples}</li>)
 return (<><h1>Rendering List</h1><li>{itemlist}</li></>)
}