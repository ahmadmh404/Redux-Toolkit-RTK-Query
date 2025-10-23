import { useDeleteProductMutation } from "../services/pokemon";

function DeleteProduct({ id }: { id: number }) {
  const [deleteProduct, data] = useDeleteProductMutation({});

  console.log("data ", data);

  return (
    <button
      onClick={() => deleteProduct(id)}
      className="px-4 py-1.5 border rounded-md"
      disabled={data.isLoading}
    >
      Delete Product
    </button>
  );
}

export default DeleteProduct;
