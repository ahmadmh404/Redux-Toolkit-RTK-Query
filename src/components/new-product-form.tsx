import { FormEvent, useState } from "react";
import { useAddProductMutation } from "../services/pokemon";

function NewProductForm() {
  const [title, setTitle] = useState("");
  const [addProduct, data] = useAddProductMutation({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim() === "") return;

    addProduct({ title });
  };

  return (
    <div className="space-y-3">
      {/* New Product Data */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <label htmlFor="title" className="flex flex-col justify-center gap-1">
          <span className="font-medium"> Product Title</span>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={data.isLoading}
            placeholder="Add Title"
            className="px-4 py-1.5 border rounded-md"
          />
        </label>

        <button
          className="px-4 py-1.5 border rounded-md"
          disabled={data.isLoading}
        >
          Add Product
        </button>
      </form>

      {/* New Product Data */}
      <div>
        {data.isLoading && <span>Loading...</span>}

        {data.data && (
          <div className="text-xl font-semibold">{data.data.title}</div>
        )}
      </div>
    </div>
  );
}

export default NewProductForm;
