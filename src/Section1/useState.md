1. What is useState in React and why is it used in functional components?

useState is a React Hook that allows functional components to manage and store state. Before Hooks were introduced, only class components could maintain state using this.state. With useState, functional components can now store, update, and manage dynamic data.
Key Points:
It allows components to remember values between renders.
It helps manage dynamic UI changes, such as form inputs, counters, and toggles.
Each call to useState creates a separate state variable.
It returns the current state value and a function to update it.
When the state changes, React re-renders the component automatically.
Example:
const [count, setCount] = useState(0);

2. What does useState return and how do you update state using it?
The useState hook returns an array with two elements:
Current state value
Function to update the state
Syntax:
const [state, setState] = useState(initialValue);
Key Points:
The first value represents the current state.
The second value is a setter function used to update the state.
Calling the setter function triggers component re-rendering.
State updates should always use the setter function, not direct modification.
The setter function can accept either a value or a function.
Example:
const [count, setCount] = useState(0);
 
setCount(5);
 
 
 
3. What happens when you call the state update function (setState) in React?
When the state update function (setState) is called, React schedules a state update and component re-render.
Key Points:
React does not immediately update the state.
Instead, it queues the update and processes it during the next render cycle.
The component re-renders with the new state value.
React compares the new virtual DOM with the previous one.
Only the changed parts of the UI are updated in the real DOM.
Example:
setCount(count + 1);
This causes the component to render again with the updated count.

4. Why should state not be mutated directly in React?
State should never be modified directly because React depends on state changes to detect UI updates.
Key Points:
Direct mutation does not trigger re-rendering.
React tracks updates through the state setter function.
Mutating state directly can cause unexpected bugs.
It breaks React's predictable state management.
Immutable updates help React optimize performance.
Incorrect:
count = count + 1
Correct:
setCount(count + 1)

5. What is a functional update in useState and when should it be used?
A functional update is when the state update function receives a function instead of a value.
Syntax:
setState(prevState => newState)
Key Points:
It uses the previous state value to compute the next state.
Useful when the new state depends on the previous state.
Prevents issues caused by asynchronous state updates.
Recommended when multiple updates happen quickly.
Helps avoid stale state problems.
Example:
setCount(prevCount => prevCount + 1);

6. How do you update state when the state value is an object?
When the state is an object, you should not overwrite the entire object unless intended. Instead, update only the required properties using the spread operator.
Key Points:
State objects must be updated immutably.
Use the spread operator (...) to copy previous values.
Only modify the property that needs updating.
This prevents loss of other properties in the object.
Ensures React properly detects the state change.
Example:
const [user, setUser] = useState({name: "John", age: 25});
 
setUser({
 ...user,
 age: 26
});

7. How do you update state when the state value is an array?
Arrays should also be updated immutably instead of modifying them directly.
Key Points:
Avoid methods like push() or splice() directly.
Use spread operator or array methods that return new arrays.
React requires a new reference to detect changes.
This ensures the component re-renders correctly.
Helps maintain predictable state updates.
Example:
const [items, setItems] = useState([]);
setItems([...items, "New Item"]);

8. What happens if you update state with the same value that it already has?
If the new state value is exactly the same as the previous state, React may skip re-rendering.
Key Points:
React compares previous state and new state.
If both values are identical, React optimizes performance.
No unnecessary rendering occurs.
This behavior is called state bailout optimization.
Helps improve application performance.
Example:
setCount(5);
If count is already 5, React may not re-render.

9. What is lazy initialization in useState?
Lazy initialization means the initial state is calculated only once when the component first renders.
Instead of passing a value directly, you pass a function that returns the value.
Key Points:
Useful when the initial state calculation is expensive.
The function runs only during the first render.
Improves performance by avoiding repeated calculations.
React stores the result as the initial state.
Recommended for heavy computations.
Example:
const [count, setCount] = useState(() => {
 return expensiveCalculation();
});

10. What are some situations where using useState is not the best choice?
While useState is useful for simple state management, it may not always be the best option.
Key Points:
When state logic becomes complex, use useReducer.
For global state, use Context API or state libraries like Redux.
For derived data, compute values instead of storing them.
For side effects, use useEffect.
For persistent values without re-render, use useRef.
Using the right hook improves performance and maintainability.