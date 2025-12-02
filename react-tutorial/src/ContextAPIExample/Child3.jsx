import Child4 from "./Child4";

const Child3 = () => {
  return (
    <>
      <h1>This is Child3 Compoenent</h1>
      <NameContext.Consumer>
        {(value) => {
          return <h3>Name: {value}</h3>;
        }}
      </NameContext.Consumer>
      <Child4 />
    </>
  );
};
export default Child3;
