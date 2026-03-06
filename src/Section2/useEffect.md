1. What is useEffect and why is it used in React?
useEffect is a React Hook used to handle side effects in functional components.
Side effects include:
API calls
DOM manipulation
Timers
Subscriptions
Key Points:
Runs after the component renders.
Replaces lifecycle methods like componentDidMount, componentDidUpdate, componentWillUnmount.
Allows code execution outside the normal rendering process.
Helps manage asynchronous operations.
Keeps components clean and organized.
Example:
useEffect(() => {
console.log("Component mounted");
});

2. What is the purpose of the dependency array in useEffect?
The dependency array controls when the effect should run.
Example:
useEffect(() => {
console.log("Effect triggered");
}, [count]);
Key Points:
It contains variables that the effect depends on.
React checks if these values change between renders.
If a dependency changes, the effect runs again.
Prevents unnecessary effect execution.
Helps optimize performance.

3. What happens when the dependency array is empty ([])?
If the dependency array is empty, the effect runs only once after the component mounts.
Key Points:
Similar to componentDidMount in class components.
Runs only during the first render.
Useful for API calls or initialization logic.
It will not run again unless the component remounts.
Prevents repeated executions.
Example:
useEffect(() => {
 fetchData();
}, []);

4. What happens when the dependency array is not provided?
If no dependency array is provided, the effect runs after every render.
Key Points:
Executes on initial render and every re-render.
Can cause performance issues if heavy logic is used.
Sometimes leads to infinite loops.
React assumes the effect depends on all values.
Usually avoided unless necessary.
Example:
useEffect(() => {
console.log("Runs every render");
});

5. What happens when a value inside the dependency array changes?
When a dependency changes, React re-runs the effect.
Key Points:
React compares previous and current values.
If a change is detected, the effect executes again.
The cleanup function runs before the next effect.
Helps keep side effects synchronized with state changes.
Commonly used for API calls based on user input.
Example:
useEffect(() => {
console.log("Count changed");
}, [count]);

6. What is a cleanup function in useEffect and when does it run?
A cleanup function is used to clean up resources before the component unmounts or before the effect runs again.
Example:
useEffect(() => {
 const timer = setInterval(() => {
  console.log("Running...");
 }, 1000);
 
 return () => clearInterval(timer);
}, []);
Key Points:
Prevents memory leaks.
Runs when the component unmounts.
Also runs before re-running the effect.
Used for timers, subscriptions, and event listeners.
Keeps application performance optimized.

7. Why should you not declare the useEffect callback function as async?
The useEffect function should not be declared async because it must return either nothing or a cleanup function, not a Promise.
Key Points:
Async functions always return Promises.
React expects a cleanup function, not a Promise.
Returning a Promise can cause unexpected behavior.
Instead, define an async function inside useEffect.
This keeps the hook predictable.
Correct approach:
useEffect(() => {
 async function fetchData() {
   const res = await fetch(url);
 }
 fetchData();
}, []);

8. Common mistakes with useEffect
Common developer mistakes include:
Missing dependencies in the dependency array.
Creating infinite loops by updating state inside effects incorrectly.
Running expensive operations on every render.
Forgetting cleanup functions.
Using useEffect for logic that should run during render.
These mistakes can cause performance problems and bugs.

9. Why does useEffect run twice in React 18 development mode?
In React 18, Strict Mode intentionally runs effects twice in development.
Key Points:
Helps detect side-effect bugs.
Ensures effects are properly cleaned up.
Only happens in development mode, not production.
Improves code reliability.
Encourages writing safe and idempotent effects.

10. When should you not use useEffect?
You should avoid useEffect when it is not required for side effects.
Examples:
Calculating derived values.
Handling simple UI logic.
Updating state based on other state unnecessarily.
Running synchronous computations.
Managing local variables.