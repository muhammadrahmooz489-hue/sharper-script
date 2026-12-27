const user = { name: 'Ali', age: 22 };
const colors = ['red', 'green', 'blue'];

const Destructuring = () => {
  const { name, age } = user; // from an object
  const [first, second] = colors; // from an array

  return (
    <section>
      <h3>Task 3: Destructuring</h3>
      <p>{name} is {age} years old.</p>
      <p>First colour: {first}, second colour: {second}</p>
    </section>
  );
};

export default Destructuring;
