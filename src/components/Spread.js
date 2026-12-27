import { useState } from 'react';

const numbers = [1, 2, 3];

const Spread = () => {
  const [list, setList] = useState([...numbers, 4, 5]); // copy and extend
  const addNext = () => setList([...list, list.length + 1]); // new array, so React re-renders

  return (
    <section>
      <h3>Task 5: Spread Operator</h3>
      <p>Original: {numbers.join(', ')}</p>
      <p>New: {list.join(', ')}</p>
      <button onClick={addNext}>Add number</button>
    </section>
  );
};

export default Spread;
