import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

function Product() {
  
  const fetchData = async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    return res.json();
  };

  const { isPending, isError, data, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchData,
  });

  if (isPending) return <h2 className="text-center mt-10">Loading...</h2>;
  if (isError)
    return <h2 className="text-center mt-10">{error.message}</h2>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data.map((item) => (
          <Link
            to={`/products/${item.id}`}
            key={item.id}
            className="group"
          >
            <div
              className="h-full border rounded-xl bg-white 
                         shadow-sm hover:shadow-xl 
                         transition-all duration-300 
                         flex flex-col"
            >
              {/* Image */}
              <div className="h-48 flex items-center justify-center p-4 bg-gray-50 rounded-t-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-full object-contain 
                             group-hover:scale-105 transition"
                />
              </div>

              {/* Content */}
              <div className="flex-1 px-4 py-3 text-center">
                <p className="text-sm text-gray-500 capitalize">
                  {item.category}
                </p>
                <p className="mt-2 font-semibold text-indigo-600 text-lg">
                  ₹{item.price}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Product;
