import ArrowFunctions from './components/ArrowFunctions';
import Variables from './components/Variables';
import Destructuring from './components/Destructuring';
import Ternary from './components/Ternary';
import Spread from './components/Spread';
import NoJsx from './components/NoJsx';

function App() {
  return (
    <div>
      <h2>ES6 in React</h2>
      <div className="grid">
        <ArrowFunctions />
        <Variables />
        <Destructuring />
        <Ternary />
        <Spread />
        <NoJsx />
      </div>
    </div>
  );
}

export default App;
