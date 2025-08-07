import React, { useState } from "react";
import Form from "./Form";
import Student from "./Student";
import type { IUser } from "../types/user";

const Main = () => {
  const [page, setPage] = useState(true);
  const [data, setData] = useState<IUser[]>([]);
  const [editUser, setEditUser] = useState<IUser | null>(null);

  const handleDelete = (id: number) => {
    const deleted = data.filter((student) => student.id !== id);
    setData(deleted);
  };

  const handleUpdate = (user: IUser) => {
    setEditUser(user);
    setPage(true);
  };

  return (
    <div className="container mx-auto ">
      <button
        onClick={() => {
          setPage((prev) => !prev);
          setEditUser(null);
        }}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded my-2"
      >
        {page ? "Student" : "Form"}
      </button>
      {page ? (
        <Form setData={setData} editUser={editUser} setEditUser={setEditUser} />
      ) : (
        <Student
          data={data}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      )}
    </div>
  );
};

export default React.memo(Main);
