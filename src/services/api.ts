import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { FlightType, UserType } from "../types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: " http://localhost:5555/api",
  }),
  tagTypes: ["Flights", "Users"],
  endpoints: (builder) => ({
    getFlights: builder.query<FlightType[], void>({
      query: () => "/flights",
      providesTags: ["Flights"],
    }),

    getUser: builder.query<UserType[], void>({
      query: () => "/users",
      providesTags: ["Users"],
    }),
    addFlight: builder.mutation({
      query: (body) => ({
        url: "/flights",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Flights"],
    }),
    addUser: builder.mutation({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Users"],
    }),
    bulkUpdateUser: builder.mutation({
      query: (body) => ({
        url: "/users/assign-flight",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useGetFlightsQuery,
  useGetUserQuery,
  useAddFlightMutation,
  useAddUserMutation,
  useBulkUpdateUserMutation,
} = api;
