import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    budget: "",
    fuelType: "Petrol",
    transmission: "Manual",
    seatingCapacity: 5,
    priority: "safety",
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.name === "budget" || e.target.name === "seatingCapacity"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setRecommendations([]);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/recommend",
        formData
      );

      setRecommendations(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="hero">
        <h1>🚗 AI Car Recommendation System</h1>
        <p>
          Find the perfect car shortlist based on your preferences.
        </p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Budget (₹)</label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="Enter budget"
                required
              />
            </div>

            <div>
              <label>Fuel Type</label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
              >
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
              </select>
            </div>

            <div>
              <label>Transmission</label>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
              >
                <option>Manual</option>
                <option>Automatic</option>
              </select>
            </div>

            <div>
              <label>Seating Capacity</label>
              <select
                name="seatingCapacity"
                value={formData.seatingCapacity}
                onChange={handleChange}
              >
                <option value={4}>4</option>
                <option value={5}>5</option>
                <option value={7}>7</option>
              </select>
            </div>

            <div>
              <label>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="safety">Safety</option>
                <option value="mileage">Mileage</option>
                <option value="performance">Performance</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn">
            Get Recommendations
          </button>
        </form>
      </div>

      {loading && (
        <div className="loading">
          Loading recommendations...
        </div>
      )}

      {!loading && recommendations.length > 0 && (
        <>
          <h2 className="section-title">Top Recommendations</h2>

          <div className="cards">
            {recommendations.map((car, index) => (
              <div
                key={index}
                className={`card ${index === 0 ? "top-card" : ""}`}
              >
                {index === 0 && (
                  <span className="badge">
                    ⭐ Best Match
                  </span>
                )}

                <h3>
                  {car.brand} {car.model}
                </h3>

                <p>
                  <strong>Price:</strong> ₹
                  {car.price.toLocaleString()}
                </p>

                <p>
                  <strong>Mileage:</strong>{" "}
                  {car.mileage} km/l
                </p>

                <p>
                  <strong>Safety:</strong>{" "}
                  {car.safetyRating} ⭐
                </p>

                <p>
                  <strong>Fuel:</strong>{" "}
                  {car.fuelType}
                </p>

                <p>
                  <strong>Transmission:</strong>{" "}
                  {car.transmission}
                </p>

                <p>
                  <strong>Seats:</strong>{" "}
                  {car.seatingCapacity}
                </p>

                <div className="score">
                  Score: {car.score}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;