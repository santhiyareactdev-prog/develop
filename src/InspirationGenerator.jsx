import * as React from 'react';
import quotes from './quotes';
import FancyText from './FancyText';
import dhoni from './assets/dhoni.avif'
export default function InspirationGenerator({children}) {
  const [index, setIndex] = React.useState(0);
  const quote = quotes[index];
  const next = () => setIndex((index + 1) % quotes.length);

  return (
    <>
    <img
        src={dhoni}
        alt="MS.Dhoni"
        width={150}
        height={170}
      />
      <p>Your inspirational quote is:</p>

      <FancyText text={quote} />
      <button onClick={next}>Inspire me again</button>
      {children}
    </>
  );
}
