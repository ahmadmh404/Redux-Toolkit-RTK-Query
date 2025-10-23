import { useGetProductByIdQuery } from "../services/pokemon";
import DeleteProduct from "./delete-product";

export function Product({ id }: { id: number }) {
  const { data: product, isError } = useGetProductByIdQuery(id);

  if (isError) return <p>Error Occurred...</p>;

  return (
    <div className="space-y-3">
      {product == null ? (
        <h1>Product not found</h1>
      ) : (
        <h1 className="text-xl font-medium">{product.title}</h1>
      )}

      <DeleteProduct id={id} />
    </div>
  );
}
