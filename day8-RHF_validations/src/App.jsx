import { useState } from "react";
import Navbar from "./components/Navbar";
import UserCards from "./components/UserCards";
import Form from "./components/Form";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);
  const [update, setUpdate] = useState({});
  


  return (
    <div className="bg-gray-500 h-screen p-5 flex flex-col gap-4">
      <Navbar setToggle={setToggle} />

      <div className="p-4 ">
        {" "}
        {toggle ? (
          <div className="flex gap-4">
            {users.map((user, idx) => (
              <UserCards
                key={idx}
                user={user}
                setToggle={setToggle}
                setUpdate={setUpdate}
              />
            ))}
          </div>
        ) : (
          <div className="h-[70] justify-center flex items-center">
            <Form setUsers={setUsers} setToggle={setToggle} update={update} setUpdate={setUpdate}/>
          </div>
        )}{" "}
      </div>
    </div>
  );
};

export default App;
