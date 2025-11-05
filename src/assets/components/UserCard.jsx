import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition duration-300">
      <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
      <p className="text-gray-500 text-sm mt-2">
        <span className="font-medium">Company:</span> {user.company.name}
      </p>
      <a
        href={`https://${user.website}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 mt-3 inline-block hover:underline"
      >
        {user.website}
      </a>
    </div>
  );
};

export default UserCard;
