import React, { useState } from 'react';
import { useAddFlightMutation, useGetFlightsQuery } from '../../services/api';
import type { FlightsFormType } from '../../types';

function Flights() {
          const [addFlight] = useAddFlightMutation();
          const { data: flightData } = useGetFlightsQuery();


          const [flightObj, setFlightObj] = useState<FlightsFormType>({
            flightNumber: "",
            companyName: "",
            departureTime: "",
            arrivalTime: "",
          });

          const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
            setFlightObj({
              ...flightObj,
              [e.target.name]: e.target.value,
            });
          };

          const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();

            addFlight({
              ...flightObj,
              departureTime: new Date(flightObj.departureTime).toISOString(),
              arrivalTime: new Date(flightObj.arrivalTime).toISOString(),
            }).then((res) => {
              console.log(res);
            });
          };
          

          return (
            <div>
              <form
                onSubmit={handleSubmit}
                className="flex gap-8 justify-center "
              >
                <input
                  className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
                  type="text"
                  placeholder="Flight num"
                  name="flightNumber"
                  onInput={handleChange}
                />
                <input
                  className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
                  type="datetime-local"
                  placeholder="departureTime"
                  name="departureTime"
                  onInput={handleChange}
                />
                <input
                  className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
                  type="datetime-local"
                  placeholder="arrivalTime"
                  name="arrivalTime"
                  onInput={handleChange}
                />
                <input
                  className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
                  type="text"
                  placeholder="flightCompany"
                  name="companyName"
                  onInput={handleChange}
                />
                <button
                  className="p-2.5 rounded-4xl cursor-pointer border "
                  type="submit"
                >
                  Create
                </button>
              </form>
              <div className="userWrapper">
                {flightData?.map((u) => {
                  return (
                    <div className="userData" key={u.id}>
                      <h3>{u.flightNumber}</h3> <p>{u.departureTime}</p>
                      <p>{u.arrivalTime}</p>
                      <p>{u.companyName}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
}

export default Flights;