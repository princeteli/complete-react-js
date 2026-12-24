import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";
import { axiosInstance } from "../config/axiosInstence";

const UsersPage = () => {
  const [usersData, setUsersData] = useState([]);
   const [loading, setLoading] = useState(true);


  console.log(usersData);

  const getUsersData = async () => {
    try {
      let res = await axiosInstance.get("/users");
      setUsersData(res.data);
      setLoading(false)
    } catch (error) {
      console.log("error is users api", error);
    }
  };

  useEffect(() => {
    getUsersData();
  }, []);

   if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Loading users...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Users</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {usersData.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
