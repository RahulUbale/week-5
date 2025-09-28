"use client";   // Required in Next.js App Router for client components

// Import React hooks
import { useState, useEffect } from "react";

export default function UseEffectExample() {
  // ------------------ STATE ------------------
  // We create a state variable `count` with an initial value of 0.
  // `count` = current number of clicks.
  // `setCount` = function used to update that number.
  const [count, setCount] = useState(0);

  // ------------------ USEEFFECT ------------------
  // What is useEffect?
  // - useEffect is a hook in React used to run *side effects*.
  // - A side effect is something that happens outside of React's normal rendering flow.
  //   Examples: updating the document title, fetching data from an API,
  //   starting or cleaning up a timer, writing to console, subscribing to an event, etc.
  //
  // How does it work here?
  // - Every time our component renders, React looks at the dependency array.
  // - If the values in the dependency array have changed, the code inside useEffect runs.
  //
  // In this example:
  // - Our dependency is `[count]`.
  // - So, the effect will run only when `count` changes.
  // - Inside the effect, we update the browser tab title with the latest count.
  useEffect(() => {
    // This line is the "side effect"
    // It updates the document tab title every time `count` changes.
    document.title = `You clicked ${count} times`;

    // Note: If you remove `[count]` and leave it empty `[]`,
    // this code would only run once when the component first loads.
    // If you remove the dependency array completely,
    // the effect would run after every single render (not efficient here).
  }, [count]);






    // Second state: data
  // `data` will hold API response once fetched.
  // `setData` updates it.
  const [data, setData] = useState(null);

  // Third state: loading
  // Used to track if the API call is still in progress.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  // define async function inside
  async function fetchData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const json = await response.json();
    setData(json);
    setLoading(false);
  }

  fetchData(); // call it

}, []); // run once


  // ------------------ UI / JSX ------------------
  return (
    <div>
      <h1>useEffect Example</h1>

      {/* Show how many times the button has been clicked */}
      <p>You clicked {count} times</p>

      {/* Button to increase the count by 1 */}
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>



            <hr />

      {/* Part 2: API Data Example */}
      <h2>Fetched Post</h2>
      {loading && <p>Loading...</p>}
      {data && (
        <div>
          <h3>{data.title}</h3>
          <p>{data.body}</p>
        </div>
      )}
    </div>
  );
}
