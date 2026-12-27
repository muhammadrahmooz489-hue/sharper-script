import { useState } from 'react';

const Ternary = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  return (
    <section>
      <h3>Task 4: Ternary Operator</h3>
      <p>{isLoggedIn ? 'Welcome Back!' : 'Please Log In'}</p>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>{isLoggedIn ? 'Log out' : 'Log in'}</button>
    </section>
  );
};

export default Ternary;
