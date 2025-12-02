import { createContext } from "react";

export const NameContext = createContext();
export const EmailContext = createContext();
export const DesignationContext = createContext();

const Parent = () => {
  return (
    <>
      <h1>ContextApi Example</h1>
      <h2>This is parent component</h2>
      <hr />
      <NameContext value={"Tanveer Ahmed"}>
        <EmailContext value={"tanveerahmed85820@gmail.com"}>
          <DesignationContext value={"MERN developer"}>
            <Child1 />
          </DesignationContext>
        </EmailContext>
      </NameContext>
    </>
  );
};
export default Parent;
