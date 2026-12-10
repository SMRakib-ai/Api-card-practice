
import { useState, useEffect } from "react";

function ApiCard({ url, type }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((result) => setData(result))
      .catch((error) => console.error(error));
  }, [url]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {data.map((item) => (
        <div
          key={item.id}
          className="border border-gray-300 rounded-xl p-5 shadow-md hover:shadow-xl transition"
        >
          {type === "posts" && (
            <>
              <h2 className="text-xl font-bold mb-3">{item.title}</h2>
              <p>{item.body}</p>
            </>
          )}

          {type === "users" && (
            <>
              <h2 className="text-xl font-bold">{item.name}</h2>
              <p>Email: {item.email}</p>
              <p>Phone: {item.phone}</p>
              <p>Website: {item.website}</p>
            </>
          )}

          {type === "albums" && (
            <>
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p>User ID: {item.userId}</p>
            </>
          )}

          {type === "photos" && (
            <>
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h2 className="font-bold">{item.title}</h2>
            </>
          )}

          {type === "comments" && (
            <>
              <h2 className="text-xl font-bold">{item.name}</h2>
              <p>Email: {item.email}</p>
              <p>{item.body}</p>
            </>
          )}

          {type === "todos" && (
            <>
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p>
                Status: {item.completed ? "Completed" : "Pending"}
              </p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ApiCard;
