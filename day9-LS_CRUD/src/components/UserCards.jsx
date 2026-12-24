const UserCards = ({ user, setToggle, deleteUser, setUpdateUser }) => {
  return (
    <div className=" p-4 bg-gray-700 border border-white rounded">
      <div className="h-40 w-40">
        <img className="object-fit h-full w-full" src={user.image} alt="" />
      </div>
      <div className="flex flex-col gap-1 text-white">
        <h1> {user.name} </h1>
        <p className="text-sm">{user.email}</p>
        <p className="text-sm">{user.mobile_No}</p>
      </div>

      <div className="flex items-center justify-between mt-2">
        <button
          onClick={() => {
            setUpdateUser(user);
            setToggle((prev) => !prev);
          }}
          className="bg-blue-500 p-1 rounded-sm text-sm text-white cursor-pointer "
        >
          Update
        </button>
        <button
          onClick={() => deleteUser(user.id)}
          className="bg-red-500 p-1 rounded-sm text-sm text-white cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCards;
