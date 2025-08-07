import React, {
  useState,
  useEffect,
  type Dispatch,
  type SetStateAction,
  type FC,
} from "react";
import type { IUser } from "../types/user";
interface Props {
  setData: Dispatch<SetStateAction<IUser[]>>;
  editUser: IUser | null;
  setEditUser: Dispatch<SetStateAction<IUser | null>>;
}
const Form: FC<Props> = ({ setData, editUser, setEditUser }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [gender, setGender] = useState<string>("male");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
      setPassword(editUser.password);
      setGender(editUser.gender);
    }
  }, [editUser]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editUser) {
      setData((prev) =>
        prev.map((item) =>
          item.id === editUser.id
            ? { ...item, name, email, password, gender }
            : item
        )
      );
      setEditUser(null);
    } else {
      const newUser: IUser = {
        id: Date.now(),
        name,
        email,
        gender,
        password,
      };
      setData((prevData) => [...prevData, newUser]);
    }

    setName("");
    setEmail("");
    setPassword("");
    setGender("male");
  };

  return (
    <div className="container mx-auto">
      <form action="" className="flex flex-col" onSubmit={handleSubmit}>
        <label htmlFor="name">Fullname</label>
        <input
          value={name}
          className="border text-white bg-slate-700 border-slate-500 rounded-lg py-2 px-4 "
          id="name"
          type="text"
          placeholder="enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="email">Email</label>
        <input
          value={email}
          className="border text-white bg-slate-700 border-slate-500 rounded-lg py-2 px-4 "
          id="email"
          type="text"
          placeholder="enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          value={password}
          className="border text-white bg-slate-700 border-slate-500 rounded-lg py-2 px-4 "
          id="password"
          type="text"
          placeholder="enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor="gender">Gender</label>
        <select
          name=""
          id="gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="border text-white bg-slate-700 border-slate-500 rounded-lg py-2 px-4"
        >
          <option value="male">male</option>
          <option value="female">female</option>
        </select>
        <button className="w-20 my-2 text-white border cursor-pointer hover:opacity-60 border-slate-700 rounded-lg py-2  bg-slate-900">
          {editUser ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default React.memo(Form);
