import React from "react";
import useFetch from "../hooks/useFetch";

const Photos = () => {
  const url = "https://api.escuelajs.co/api/v1/products";
  const { data, loading, error } = useFetch(url);

  if (loading) return <h2 style={{ color: "white" }}>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>Error: {error}</h2>;

  return (
    <div>
      <h1 className="title">Photos</h1>

      <div className="grid">
        {data.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.images[0]} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Photos;
