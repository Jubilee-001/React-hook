import { useState } from "react";

function Counter() {
  let [count, setCount] = useState(1);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }
  return (
    <section>
      <>
        <p>count: {count}</p>
        <button onClick={increment}>Increment</button>
      </>
      <>
        <button onClick={decrement}>Decrement</button>
      </>
      <>
        <button onClick={reset}>Reset</button>
      </>
    </section>
  );
}

export default Counter;
