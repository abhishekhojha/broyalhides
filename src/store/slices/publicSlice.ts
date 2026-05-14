import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ProductsResponse, ProductFilters } from "@/types/product";
import type { CategoriesResponse } from "@/types/category";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export const publicApi = createApi({
  reducerPath: "publicApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api`,
  }),
  endpoints: (builder) => ({
    getPublicProducts: builder.query<ProductsResponse, ProductFilters | void>({
      query: (filters) => {
        const params = filters || {};
        return {
          url: "/public/products",
          params,
        };
      },
      transformResponse: (response: { data: ProductsResponse }) => response.data,
    }),
    getPublicCategories: builder.query<CategoriesResponse, void>({
      query: () => "/public/categories",
      transformResponse: (response: { data: CategoriesResponse }) => response.data,
    }),
    getSections: builder.query<{ sections: any[] }, void>({
      query: () => "/sections",
      transformResponse: (response: { data: { sections: any[] } }) => response.data,
    }),
  }),
});

export const { useGetPublicProductsQuery, useGetPublicCategoriesQuery, useGetSectionsQuery } = publicApi;
