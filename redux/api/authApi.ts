import { baseApi } from "./baseApi";
export const USERS_URL = "/users";
export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/login`,
        method: "POST",
        body: data,
      }),
    }),
    getSingleUser: builder.query({
      query: (id) => ({
        url: `${USERS_URL}/${id}`,
        method: "GET",
      }),
    }),
    updateUser: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/${data?.id}`,
        method: "PATCH",
        data: data,
      }),
    }),
  }),
});

export const { useLoginUserMutation, useGetSingleUserQuery ,useUpdateUserMutation} = authApi;
