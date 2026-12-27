// Regular function
function RegularGreeting() {
  return <p>Hello from a regular function</p>;
}

// Same thing as an arrow function (implicit return)
const Greeting = () => <p>Hello, React! (arrow function)</p>;

const ArrowFunctions = () => (
  <section>
    <h3>Task 1: Arrow Functions</h3>
    <RegularGreeting />
    <Greeting />
  </section>
);

export default ArrowFunctions;
