import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const fetchData = async () => {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
  };

  const { isPending, isError, error, data } = useQuery({
    queryKey: ["productDetails", id], // IMPORTANT
    queryFn: fetchData,
  });

  if (isPending) return <h2>Loading...</h2>;
  if (isError) return <h2>{error.message}</h2>;

  return (
    <div className="flex mt-10 ml-10">
      <div className="w-150 h-100 border p-4">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-90 object-contain"
        />
        </div>
        <div className="ml-10">
        <h3 className="mt-3 font-medium">{data.title}</h3>
        <p className="text-indigo-600 font-semibold">₹{data.price}</p>
        <div className="mt-5  flex flex-wrap">
        <span className="text-gray-500 w-150 text-justify">{data.description}</span>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
