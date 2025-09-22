import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import { ENDPOINTS } from "./config"; // configure your product endpoints here

function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    description: "",
    price: ""
  });
  const [editing, setEditing] = useState(false);

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(ENDPOINTS.products);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        // Update product
        await axios.put(ENDPOINTS.productById(formData.id), formData);
        setEditing(false);
      } else {
        // Add product: remove 'id' before sending
        const { id, ...newProduct } = formData;
        await axios.post(ENDPOINTS.products, newProduct);
      }
      setFormData({ id: "", name: "", description: "", price: "" });
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  // Edit Product
  const handleEdit = (prod) => {
    setFormData(prod);
    setEditing(true);
  };

  // Delete Product
  const handleDelete = async (id) => {
    try {
      await axios.delete(ENDPOINTS.productById(id));
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="app-container">
      <h1>Product Management</h1>

      {/* Product Form */}
      <form onSubmit={handleSubmit} className="product-form">
        {editing && (
          <input
            type="number"
            name="id"
            placeholder="ID"
            value={formData.id}
            onChange={handleChange}
            required
          />
        )}

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <button type="submit">{editing ? "Update" : "Add"} Product</button>
      </form>

      {/* Product Table */}
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>{prod.name}</td>
                <td>{prod.description}</td>
                <td>{prod.price}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(prod)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(prod.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
