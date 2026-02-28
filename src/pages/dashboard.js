import { useEffect, useState } from "react";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects/list")
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-6">My Projects</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
            <div key={p._id} className="bg-white p-6 rounded shadow">
              <div className="font-bold text-lg mb-2">{p.name}</div>
              <div className="text-gray-600">Type: {p.type}</div>
              <div className="text-gray-600">Start: {p.startDate?.slice(0,10)}</div>
              <div className="text-gray-600">Duration: {p.duration} days</div>
            </div>
          ))}
        </div>
      )}
      <button className="mt-8 px-6 py-2 bg-blue-600 text-white rounded font-bold">+ Create Project</button>
    </div>
  );
}
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects/list")
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-6">My Projects</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
            <div key={p._id} className="bg-white p-6 rounded shadow">
              <div className="font-bold text-lg mb-2">{p.name}</div>
              <div className="text-gray-600">Type: {p.type}</div>
              <div className="text-gray-600">Start: {p.startDate?.slice(0,10)}</div>
              <div className="text-gray-600">Duration: {p.duration} days</div>
            </div>
          ))}
        </div>
      )}
      <button className="mt-8 px-6 py-2 bg-blue-600 text-white rounded font-bold">+ Create Project</button>
    </div>
  );
}
