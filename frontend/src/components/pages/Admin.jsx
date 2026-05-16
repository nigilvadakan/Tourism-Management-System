import React, { useState, useEffect } from "react";
import "./Admin.css";

export default function Admin() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    type: "domestic",
    description: "",
    highlights: "",
    price: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/packages");
      const data = await res.json();
      setPackages(data);
    } catch (err) {
      console.error("Failed to fetch packages", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async () => {
  if (!form.name || !form.price) return alert("Name and price are required");

  const priceNum = Number(form.price);
  if (isNaN(priceNum) || priceNum <= 0) return alert("Price must be a valid number greater than 0");

  const packageData = { ...form, price: priceNum };

  const url = editingId
    ? `http://localhost:3000/api/packages/${editingId}`
    : "http://localhost:3000/api/packages";
  const method = editingId ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(packageData)
    });

    if (res.ok) {
      alert(editingId ? "Package updated" : "Package added");
      setForm({ name: "", type: "domestic", description: "", highlights: "", price: "" });
      setEditingId(null);
      fetchPackages();
    } else {
      const errorData = await res.json();
      alert("Error saving package: " + (errorData.error || res.statusText));
    }
  } catch (err) {
    console.error(err);
    alert("Error saving package: " + err.message);
  }
};



  const handleEdit = (pkg) => {
    setForm(pkg);
    setEditingId(pkg._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this package?")) return;
    try {
      const res = await fetch(`http://localhost:3000/api/packages/${id}`, {
        method: "DELETE",
      });
      if (res.ok) fetchPackages();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-container">
      <h1>Tourism Packages Admin Dashboard</h1>

      {/* Form Section */}
      <div className="admin-form-section admin-form">
        <h2 className="section-heading">{editingId ? "Edit Package" : "Add Package"}</h2>

        <input
          type="text"
          name="name"
          placeholder="Package Name"
          value={form.name}
          onChange={handleChange}
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="domestic">Domestic</option>
          <option value="international">International</option>
        </select>

        <textarea
          name="description"
          placeholder="Short Description"
          value={form.description}
          onChange={handleChange}
        />

        <textarea
          name="highlights"
          placeholder="Highlights"
          value={form.highlights}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price in ₹"
          value={form.price}
          onChange={handleChange}
        />

        <button className="primary-btn" onClick={handleSubmit}>
          {editingId ? "Update Package" : "Add Package"}
        </button>
      </div>

      {/* Packages List */}
      <div className="services-list-section">
        <h2 className="section-heading">All Packages</h2>
        <div className="services-list">
          {packages.length === 0 ? (
            <p>No packages found.</p>
          ) : (
            packages.map((pkg) => (
              <div key={pkg._id} className="service-card-admin">
                <h3>
                  {pkg.name} ({pkg.type === "domestic" ? "Domestic" : "International"}) - ₹{pkg.price}
                </h3>
                <p>{pkg.description}</p>
                <p><strong>Highlights:</strong> {pkg.highlights}</p>
                <div className="btn-group">
                  <button className="white-btn" onClick={() => handleEdit(pkg)}>Edit</button>
                  <button className="yellow-btn" onClick={() => handleDelete(pkg._id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
