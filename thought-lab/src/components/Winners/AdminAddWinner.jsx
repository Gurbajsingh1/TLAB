import React, { useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

const AdminAddWinner = () => {
  const [formData, setFormData] = useState({
    name: "",
    branch: "",
    year: "",
    achievement: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // handle text input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle image input
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("branch", formData.branch);
      data.append("year", formData.year);
      data.append("achievement", formData.achievement);
      data.append("description", formData.description);
      if (image) data.append("image", image);
      const res = await axios.post(
        "http://localhost:5500/add-winner",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ Winner added successfully!");
      console.log("Response:", res.data);

      // reset form
      setFormData({
        name: "",
        branch: "",
        year: "",
        achievement: "",
        description: "",
      });
      setImage(null);
    } catch (err) {
      console.error("Error adding winner:", err);
      alert("❌ Failed to add winner");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="add-winner-container"
      style={{ maxWidth: "500px", margin: "auto" }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        🏆 Add Winner
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData?.name}
          onChange={handleChange}
          required
          className="input-field"
        />
        <input
          type="text"
          name="branch"
          placeholder="Enter Branch"
          value={formData?.branch}
          onChange={handleChange}
          required
          className="input-field"
        />
        <input
          type="text"
          name="year"
          placeholder="Enter Year"
          value={formData?.year}
          onChange={handleChange}
          required
          className="input-field"
        />
        <input
          type="text"
          name="achievement"
          placeholder="Enter Achievement"
          value={formData?.achievement}
          onChange={handleChange}
          required
          className="input-field"
        />
        <textarea
          name="description"
          placeholder="Enter Description"
          value={formData?.description}
          onChange={handleChange}
          rows="3"
          className="input-field"
        ></textarea>

        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
          className="input-field"
        />

        <button
          type="submit"
          disabled={loading}
          className="submit-btn"
          style={{
            backgroundColor: "#007bff",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            width: "100%",
            marginTop: "10px",
          }}
        >
          {loading ? "Adding..." : "Add Winner"}
        </button>
      </form>
    </div>
  );
};

export default AdminAddWinner;
