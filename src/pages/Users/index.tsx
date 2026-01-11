
    import React, {useState } from "react";
import {
  useAddUserMutation,
  useBulkUpdateUserMutation,
  useGetFlightsQuery,
  useGetUserQuery,
} from "../../services/api";
import type { UserFormType } from "../../types";

function Users() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const [addUser] = useAddUserMutation();
  const [bulkUpdate] = useBulkUpdateUserMutation();
  const { data: userData } = useGetUserQuery();
  const {data: flightData} = useGetFlightsQuery();

  const [userObj, setUserObj] = useState<UserFormType>({
    name: "",
    country: "",
    age: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserObj({
      ...userObj,
      [e.target.name]: e.target.value,
    });
  };

  const create = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    addUser({
      ...userObj,
      age: Number(userObj.age),
    }).then((res) => {
      console.log(res);
    });
  };

  const setCheckbox = (e: React.ChangeEvent<HTMLInputElement>, id:number) => {
    e.target.checked
      ? setSelectedIds([...selectedIds, id])
      : setSelectedIds([...selectedIds.filter((a) => a !== id)]);
  };

  const setSelectedFligth = (flightId: number) => {
    bulkUpdate({ userIds: selectedIds, flightId }).then((res) => {
      console.log(res);
    });
    setSelectedIds([]);
  };

  return (
    <>
      <form onSubmit={create} className="inputWrapper">
        <input
          type="text"
          placeholder="name"
          name="name"
          onInput={handleChange}
        />
        <input
          type="number"
          placeholder="age"
          name="age"
          onInput={handleChange}
        />
        <input
          type="text"
          name="country"
          placeholder="country"
          onInput={handleChange}
        />
        <button type="submit">set</button>
      </form>

      {selectedIds.length > 0 && (
        <div className="flex justify-center items-center gap-5 mt-9">
          {flightData?.map((r) => {
            return (
              <button
                className="border px-2 py-1 rounded"
                onClick={() => setSelectedFligth(r.id)}
              >
                {r.flightNumber}
              </button>
            );
          })}
        </div>
      )}

      <div className="userWrapper">
        {userData?.map((u) => {
          return (
            <div className="userData" key={u.id}>
              <input
                type="checkbox"
                className=" w-5 h-5 border-2 checked:bg-blue-600 cursor-pointer"
                checked={selectedIds.includes(u.id)}
                onChange={(e) => {
                  setCheckbox(e, u.id);
                }}
              />
              <h3>{u.name}</h3> <p>{u.age}</p>
              <p>{u.country}</p>
              <p>{u?.flight?.flightNumber}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Users;
