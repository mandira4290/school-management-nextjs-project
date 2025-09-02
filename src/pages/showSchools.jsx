
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState("");

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await fetch("/api/schools/get-schools");
        const data = await res.json();
        setSchools(data.schools);
        setFilteredSchools(data.schools); // Initially show all
      } catch (err) {
        console.error("Failed to fetch schools:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchools();
  }, []);

  // Filter when user types
  useEffect(() => {
    const filtered = schools.filter((school) =>
      school.city.toLowerCase().includes(searchCity.toLowerCase())
    );
    setFilteredSchools(filtered);
  }, [searchCity, schools]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading schools...</p>;
  if (filteredSchools.length === 0) return <p style={{ textAlign: "center" }}>No schools found for this city.</p>;

  return (
    <div>
      {/* 🔍 Search Bar */}
      <div className="header">
        <h1>Schools</h1>
        <input
          type="text"
          placeholder="Search by city..."
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />
      </div>

      <div className="grid">
        {filteredSchools.map((school) => (
          <div key={school.id} className="card">
            <div className="image-container">
              <img src={`/schoolImages/${school.image}`} alt={school.name} />
            </div>
            <div className="info">
              <p><strong>School Name:</strong> {school.name}</p>
              <p><strong>Address:</strong> {school.address}</p>
              <p><strong>City:</strong> {school.city}</p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .header {
          text-align: center;
          padding: 2rem 1rem 0;
        }

        .header h1 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .header input {
          padding: 0.5rem 1rem;
          border-radius: 5px;
          border: 1px solid #ccc;
          width: 80%;
          max-width: 400px;
          font-size: 1rem;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          padding: 2rem;
        }

        .card {
          border-radius: 10px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 3px 10px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }

      .image-container {
  width: 100%;
  height: 350px;
  background: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid green;
  border-radius: 5px;
}

.image-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

        
          @media (max-width: 480px) {
  .image-container {
    height: 120px;       /* smaller image height */
  }
  .header h1 {
    font-size: 1.5rem;   /* smaller heading */
  }
  .info p {
    font-size: 0.85rem;  /* smaller text */
  }
  .header input {
    width: 95%;           /* search bar almost full width */
  }
}

        .info p {
          margin: 0.3rem 0;
          font-size: 0.95rem;
          color: #333;
        }

        .info strong {
          color: #000;
        }

        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr;
            padding: 1rem;
          }

          .image-container {
            height: 150px;
          }
        }
      `}</style>
    </div>
  );
}
