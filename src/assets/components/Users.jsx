import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./SearchBar";
import UserCard from "./UserCard";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getuserdata()
  }, []);

  const getuserdata = async()=>{
    const result =  await axios.get("https://jsonplaceholder.typicode.com/users")
    console.log('====================================');
    console.log(result);
    console.log('====================================');
    setUsers(result.data)
  }
// 






//filteruser
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        User Dashboard
      </h1>

      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <p className="text-center text-gray-600 col-span-full">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Users;
