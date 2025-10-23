import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { DummyProduct } from "../../types";

export const productsAPI = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    // get all products
    getAllProducts: builder.query({
      query: () => "/products",
    }),

    // get product by id
    getProductById: builder.query<DummyProduct, number>({
      query: (id) => `/products/${id}`,
    }),

    // Add a new Record
    addProduct: builder.mutation<Partial<DummyProduct>, Partial<DummyProduct>>({
      query: (newProduct) => ({
        url: "/products/add",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: newProduct,
      }),
    }),

    // edit a product
    updateProduct: builder.mutation<
      Partial<DummyProduct>,
      { id: number; data: Partial<DummyProduct> }
    >({
      query: (updateProduct) => ({
        url: `/products/${updateProduct.id}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: updateProduct.data,
      }),
    }),

    // delete a product
    deleteProduct: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      }),
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsAPI;
