import { useState } from "react";
import Navbar from "./components/Navbar";
import UserCards from "./components/UserCards";
import Form from "./components/Form";

const App = () => {
  // localStorage.setItem("name", "prince");
  // let name = localStorage.getItem("name");
  // console.log(name);

  // let obj ={
  //   name:"Prince",
  //   age:20
  // }
  // localStorage.setItem("user",JSON.stringify(obj))
  // let StringUser = localStorage.getItem("user")
  // console.log("user is string -> ",StringUser)
  // let strToObj = JSON.parse(StringUser)
  // console.log("user is obj -> " ,strToObj)

  const [toggle, setToggle] = useState(true);
  const [users, setUsers] = useState(
    () => JSON.parse(localStorage.getItem("users")) || [],
  );

  const deleteUser = (id) => {
    let filterUser = users.filter((elem) => elem.id !== id);
    setUsers(filterUser);
    localStorage.setItem("users", JSON.stringify(filterUser));
  };

  const [updateUser, setUpdateUser] = useState(null);


  return (
    <div className="bg-gray-500 h-screen p-5 flex flex-col gap-4">
      <Navbar setToggle={setToggle} setUpdateUser={setUpdateUser}  />

      <div className="p-4 ">
        {" "}
        {toggle ? (
          <div className="flex gap-4">
            {users.map((user, idx) => (
              <UserCards
                key={idx}
                user={user}
                id={idx}
                setToggle={setToggle}
                deleteUser={deleteUser}
                setUpdateUser={setUpdateUser}
              />
            ))}
          </div>
        ) : (
          <div className="h-[70] justify-center flex items-center">
            <Form users={users} setUsers={setUsers} setToggle={setToggle} updateUser={updateUser} />
          </div>
        )}{" "}
      </div>
    </div>
  );
};

export default App;
