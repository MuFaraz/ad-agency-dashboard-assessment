import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Campaign {
  id: string;
  name: string;
  client: string;
  status: string;
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  roas: number;
}

export const campaignApi = createApi({
  reducerPath: "campaignApi",
  baseQuery: fetchBaseQuery({ 
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Campaign"],
  endpoints: (builder) => ({
    getCampaigns: builder.query<{ items: Campaign[], total: number }, any>({
      query: (params) => ({
        url: "/campaigns",
        params,
      }),
      providesTags: ["Campaign"],
    }),
    createCampaign: builder.mutation<Campaign, Partial<Campaign>>({
      query: (body) => ({
        url: "/campaigns",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Campaign"],
    }),
    updateCampaign: builder.mutation<Campaign, { id: string; body: Partial<Campaign> }>({
      query: ({ id, body }) => ({
        url: `/campaigns/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Campaign"],
    }),
  }),
});

export const { 
  useGetCampaignsQuery, 
  useCreateCampaignMutation, 
  useUpdateCampaignMutation 
} = campaignApi;
