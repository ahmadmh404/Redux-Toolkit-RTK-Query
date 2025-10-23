"use client";

import { useGetAllProductsQuery } from "../services/pokemon";
import NewProductForm from "./new-product-form";
import { Product } from "./Product";
import { UpdateProductForm } from "./update-product-form";

function AllProducts() {
  const { data, isError, isLoading } = useGetAllProductsQuery({});

  if (isLoading) return <h1>Loading....</h1>;
  if (isError) return <h2>error occurred</h2>;

  return (
    <div>
      {/* Add Product */}
      {/* <NewProductForm /> */}

      {/* Update Product */}
      {/* <UpdateProductForm id={1} /> */}

      <div>
        {data == null ? (
          <h1>Product not found</h1>
        ) : (
          <div>
            <Product id={data.products.at(0)?.id} />
          </div>
        )}
      </div>
    </div>
  );
}

export default AllProducts;
