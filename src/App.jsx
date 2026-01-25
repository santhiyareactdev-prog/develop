import {getImageUrl} from './utils.jsx'

export default function App() {
  return (
    <div>
      <h1>Notable Scientists</h1>
      <section className='profile'>
        <img 
        src={getImageUrl('szV5sdG')} 
        alt="Maria" 
        width={70}
        height={60}/>
        <ul>
          <li>
            <b>Profession: </b> 
            physicist and chemist
          </li>
          <li>
            <b>Awards: 4 </b> 
            (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)
          </li>
          <li>
            <b>Discovered: </b>
            polonium (chemical element)
          </li>
        </ul>
      </section>
      <section className='profile'>
        <img 
        src={getImageUrl('YfeOqp2')} 
        alt="Maria" 
        width={70}
        height={60}/>
        <ul>
          <li>
            <b>Profession: </b> 
            physicist and chemist
          </li>
          <li>
            <b>Awards: 4 </b> 
            (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)
          </li>
          <li>
            <b>Discovered: </b>
            polonium (chemical element)
          </li>
        </ul>
      </section>
    </div>
  );
}

