const UseRefExample = () => {
  let [name, setName] = useState("");
  let email = useRef("");
  console.log("Component is rendered");

  function postData() {
    alert(`
      Name: ${name}
      Email: ${email.current}
      `);
  }
  return (
    <>
      <h1>useRef Example</h1>
      <input
        type="text"
        name="name"
        onChange={(e) => setName(e.target.value)}
        placeholder="Full Name"
      />
      <input
        type="email"
        name="email"
        onChange={(e) => (email.current = e.target.value)}
        placeholder="Email Address"
      />
      <button onClick={postData}>Submit</button>
    </>
  );
};

export default UseRefExample;
