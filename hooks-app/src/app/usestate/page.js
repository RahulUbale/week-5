"use client";   // This directive is REQUIRED when using Next.js App Router.
                // By default, files under app/ are Server Components.
                // Adding "use client" at the very top marks this file as a Client Component,
                // which allows you to use hooks like useState and handle browser events.

import { useState } from "react"; 
// Here we import the useState hook from React.
// useState is a "hook" that lets functional components hold and update state (dynamic data).
// React exports it as a named function, so we use { useState } instead of default import.

export default function UStatePage() { 
  // This defines a React component called UStatePage.
  // "export default" means this is the main component exported from the file,
  // so Next.js will treat this as the page to render at /usestate.
  // Function name begins with a capital letter (UStatePage) because React
  // requires components to be capitalized. If you name it lowercase, React treats it as HTML.

  const [count, setCount] = useState(0);
  // We are calling the useState hook and passing an initial value of 0.
  // useState returns an array with exactly two items:
  //   1. The current state value (here named `count`).
  //   2. A setter function that lets you update the state (here named `setCount`).
  //
  // We use JavaScript array destructuring to unpack these into variables:
  // - `count` will always hold the current state value.
  // - `setCount` is a function that we call whenever we want to change `count`.
  //
  // Example: setCount(5) will change `count` to 5, and React will re-render the component.
  // Important: you NEVER directly modify count (like count = 5). You must use setCount.

  return (
    <div>
      {/* This is a simple wrapper <div> to hold our UI. */}

      <h1>useState Example</h1>
      {/* A heading for the page, just static text. */}

      <p>Count: {count}</p>
      {/* <p> shows the current state. The curly braces {count} insert the
          current value of the count variable into the HTML output.
          Whenever count changes, React re-renders and updates this text automatically. */}

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      {/* This button increments the counter.
          - onClick is a special React event prop. It takes a function.
          - Here we give it an arrow function () => setCount(count + 1).
          - When clicked, React will run that function, which calls setCount with (count + 1).
          - React updates state, triggers a re-render, and the new value of count is displayed. */}

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      {/* Similar to above, but subtracts 1 from count instead. */}

      <button onClick={() => setCount(0)}>
        Reset
      </button>
      {/* This resets count back to 0.
          We call setCount(0), so count becomes 0 and the UI updates. */}

    </div>
  );
}
