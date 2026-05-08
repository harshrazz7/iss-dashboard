import { useEffect, useState } from "react";

function App() {
  const [iss, setIss] = useState(null);

  const astronauts = [
    "Sunita Williams",
    "Butch Wilmore",
    "Crew Member 3"
  ];

  const news = [
    {
      title: "NASA monitors ISS movement",
      source: "NASA",
    },
    {
      title: "SpaceX prepares new launch",
      source: "Space News",
    },
    {
      title: "Astronauts conduct experiments",
      source: "Science Daily",
    },
  ];

  const fetchISS = async () => {
    const res = await fetch(
      "http://api.open-notify.org/iss-now.json"
    );

    const data = await res.json();

    setIss(data.iss_position);
  };

  useEffect(() => {
    fetchISS();

    const interval = setInterval(fetchISS, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl font-bold mb-6">
        ISS Intelligence Dashboard
      </h1>

      <div className="bg-zinc-900 p-6 rounded-2xl mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          ISS Tracker
        </h2>

        <p>
          Latitude: {iss?.latitude || "Loading..."}
        </p>

        <p>
          Longitude: {iss?.longitude || "Loading..."}
        </p>

        <p className="mt-2 text-green-400">
          Auto updates every 15 seconds
        </p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-2xl mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          People In Space
        </h2>

        <p>Total Astronauts: {astronauts.length}</p>

        {astronauts.map((name, index) => (
          <p key={index}>{name}</p>
        ))}
      </div>

      <div className="bg-zinc-900 p-6 rounded-2xl">
        <h2 className="text-2xl font-semibold mb-4">
          Latest Space News
        </h2>

        {news.map((article, index) => (
          <div
            key={index}
            className="border-b border-zinc-700 py-3"
          >
            <h3 className="text-lg font-bold">
              {article.title}
            </h3>

            <p className="text-zinc-400">
              Source: {article.source}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;