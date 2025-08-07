import React, { type FC } from "react";
import maleImage from "../assets/male.png";
import femaleImage from "../assets/female.png";
import type { IUser } from "../types/user";
interface Props {
  data: IUser[];
  handleDelete: (id: number) => void;
  handleUpdate: (user: IUser) => void;
}
const Student: FC<Props> = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <div className="grid lg:grid-cols-5 md:grid-cols-3 gap-3">
        {data?.map((item) => (
          <div key={item.id} className="p-4 bg-slate-800 rounded-xl ">
            <div className="relative">
              <img
                src={item.gender === "male" ? maleImage : femaleImage}
                alt=""
                className="size-40 object-cover mx-auto rounded-full"
              />
            </div>

            <div className="text-center mt-4">
              <h3 className="font-bold text-xl text-white">{item.name}</h3>
              <p className="my-2 text-gray-500">{item.email}</p>

              <div className="flex gap-2 mt-4">
                <button
                  className="py-0.5 border rounded-lg text-sm flex-1 text-red-500"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
                <button
                  className="py-0.5 border rounded-lg text-sm flex-1 text-green-700"
                  onClick={() => handleUpdate(item)}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(Student);
