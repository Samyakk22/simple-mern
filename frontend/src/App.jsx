import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios
      .getaxios.get("http://52.3.197.187:5000/api/message")
      .then((res) => {
        setMsg(res.data.message);
      });
  }, []);

  return (
    <div>
      <h1>Simple MERN App</h1>
      <h2>{msg}</h2>
    </div>
  );
}

export default App;