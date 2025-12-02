import { useState, useEffect } from "react";

const UseEffectExample = () => {
  const [num1, setNum1] = useState(1);
  const [num2, setNum2] = useState(1);
  const [num3, setNum3] = useState(1);

  const handleNum1 = () => {
    setNum1(num1 + 1);
  };
  const handleNum2 = () => {
    setNum2(num2 + 1);
  };
  const handleNum3 = () => {
    setNum3(num3 + 1);
  };

  //useEffect without dependency, called setup function every time when component is rendered
  useEffect(() => {
    console.log("useEffect without dependency is called");
  });

  //useEffect with dependency Array, Called setup function only one time, when component is mounted
  useEffect(() => {
    console.log("useEffect with Empty Dependency array is called");
  }, []);

  //UseEffect with dependency, called setup function every time when dependency is changed
  useEffect(() => {
    return console.log("useEffect with dependency is called");
  }, [num2]);

  return (
    <>
      <h2>
        num1 = {num1} | num2 = {num2} | num3 = {num3}
      </h2>
      <button onClick={handleNum1}>Num1</button>
      <button onClick={handleNum2}>Num2</button>
      <button onClick={handleNum3}>Num3</button>
    </>
  );
};

export default UseEffectExample;
