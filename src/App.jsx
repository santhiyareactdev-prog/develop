
function Item({name, isPacked}){

  return (
    <li>{name}{isPacked ?'✅' : '❌'}</li>
  )

}
export default function App(){
  return(
    <section>
      <h1> Exporing the conditional Rendering</h1>
      <ul>
         <Item 
          isPacked={true} 
          name="Aggresiveness with Virat Koli" 
        />
         <Item 
          isPacked={true} 
          name="Election With Vijay" 
        />
         <Item 
          isPacked={false} 
          name="Cricket with Dhoni" 
        />
         <Item 
          isPacked={true} 
          name="Pani with josy George" 
        />
         <Item 
          isPacked={false} 
          name="Space with sunitha" 
        />
         <Item 
          isPacked={true} 
          name="Car with gear" 
        />
         <Item 
          isPacked={false} 
          name="Helmet with a golden leaf " 
        />
         <Item 
          isPacked={true} 
          name="Space with root" 
        />
      </ul>
    </section>
  )
}