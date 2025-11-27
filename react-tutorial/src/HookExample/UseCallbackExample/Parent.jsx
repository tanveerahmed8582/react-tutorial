import { useCallback, useState } from "react";
import Child from "./child";

const Parent = () => {
  let [num1, setNum1] = useState(1);
  let [num2, setNum2] = useState(1);
  let [num3, setNum3] = useState(1);

  let child = useCallback(<Child />, [num2]);

  console.log("Parent component is rendered");
  return (
    <>
      <h1>useCallback Example</h1>
      <h2>This is parent component</h2>
      <h3>
        num1 = {num1} | num2 = {num2} | num3 = {num3}{" "}
      </h3>
      <button onClick={() => setNum1(num1 + 1)}>Inc Num1</button>
      <button onClick={() => setNum2(num2 + 1)}>Inc Num2</button>
      <button onClick={() => setNum3(num3 + 1)}>Inc Num3</button>
      <hr />
      <Child></Child>
    </>
  );
};
export default Parent;
