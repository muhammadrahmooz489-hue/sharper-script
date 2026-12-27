import { useState } from 'react';

const title = 'React ES6 Lab'; // const: cannot be reassigned

const Variables = () => {
  const [clicks, setClicks] = useState(0);
  let label = 'not clicked yet'; // let: can be reassigned, block scoped
  if (clicks > 0) label = `clicked ${clicks} time(s)`;

  return (
    <section>
      <h3>Task 2: let and const</h3>
      <p>{title}: {label}</p>
      <button onClick={() => setClicks(clicks + 1)}>Click</button>
    </section>
  );
};

export default Variables;
