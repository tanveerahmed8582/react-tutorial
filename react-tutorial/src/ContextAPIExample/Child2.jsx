import Child3 from "./Child3";
import { NameContext, EmailContext, DesignationContext } from "./Parent";

const Child2 = () => {
  let name = useContext(NameContext);
  let email = useContext(EmailContext);
  let designation = useContext(DesignationContext);
  return (
    <>
      <h1>This is child2 component</h1>
      <h3>Name: {name}</h3>
      <h3>Email: {email}</h3>
      <h3>Designation: {designation}</h3>
      <Child3 />
    </>
  );
};
export default Child2;
