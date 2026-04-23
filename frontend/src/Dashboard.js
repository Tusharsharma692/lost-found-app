import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: "",
    date: "",
    contactInfo: ""
  });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await axios.get("http://localhost:5000/api/items");
    setItems(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addItem = async () => {
    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/items/${editingId}`,
        form,
        { headers: { Authorization: token } }
      );
      setEditingId(null);
    } else {
      await axios.post(
        "http://localhost:5000/api/items",
        form,
        { headers: { Authorization: token } }
      );
    }

    setForm({
      itemName: "",
      description: "",
      type: "Lost",
      location: "",
      date: "",
      contactInfo: ""
    });

    fetchItems();
  };

  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/items/${id}`, {
      headers: { Authorization: token }
    });
    fetchItems();
  };

  const searchItems = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/items/search?name=${search}`
    );
    setItems(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (!token) {
    window.location.href = "/";
  }

  return (
    <div className="container mt-4">
      <h2>Lost & Found Dashboard</h2>

      <button className="btn btn-danger mb-3" onClick={logout}>
        Logout
      </button>

      {/* FORM */}
      <div className="card p-3 mb-4">
        <h4>{editingId ? "Edit Item" : "Add Item"}</h4>

        <input name="itemName" value={form.itemName}
          className="form-control mb-2"
          placeholder="Item Name"
          onChange={handleChange} />

        <input name="description" value={form.description}
          className="form-control mb-2"
          placeholder="Description"
          onChange={handleChange} />

        <select name="type" value={form.type}
          className="form-control mb-2"
          onChange={handleChange}>
          <option>Lost</option>
          <option>Found</option>
        </select>

        <input name="location" value={form.location}
          className="form-control mb-2"
          placeholder="Location"
          onChange={handleChange} />

        <input type="date" name="date" value={form.date}
          className="form-control mb-2"
          onChange={handleChange} />

        <input name="contactInfo" value={form.contactInfo}
          className="form-control mb-2"
          placeholder="Contact Info"
          onChange={handleChange} />

        <button className="btn btn-primary" onClick={addItem}>
          {editingId ? "Update Item" : "Add Item"}
        </button>
      </div>

      {/* SEARCH */}
      <div className="mb-3">
        <input className="form-control mb-2"
          placeholder="Search by name"
          onChange={(e) => setSearch(e.target.value)} />

        <button className="btn btn-warning" onClick={searchItems}>
          Search
        </button>
      </div>

      {/* ITEMS */}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item._id}
            className="list-group-item d-flex justify-content-between">

            <div>
              <strong>{item.itemName}</strong> ({item.type}) <br />
              {item.description} <br />
              📍 {item.location} | 📞 {item.contactInfo}
            </div>

            <div>
              <button className="btn btn-warning btn-sm me-2"
                onClick={() => {
                  setForm(item);
                  setEditingId(item._id);
                }}>
                Edit
              </button>

              <button className="btn btn-danger btn-sm"
                onClick={() => deleteItem(item._id)}>
                Delete
              </button>
            </div>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;