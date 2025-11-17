import { useEffect, useState, useRef } from "react";

export default function Cars({ user }) {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    id: null,
    model: "",
    brand: "",
    year: "",
    price: "",
    photo: "",
  });
  const [editing, setEditing] = useState(false);
  const fileInputRef = useRef(null);

  const API_URL = "http://localhost:5000/cars";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  const resetForm = () => {
    setForm({ id: null, model: "", brand: "", year: "", price: "", photo: "" });
    if (fileInputRef.current) fileInputRef.current.value = null;
    setEditing(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return setForm((f) => ({ ...f, photo: "" }));

    const reader = new FileReader();
    reader.onload = (ev) => setForm((f) => ({ ...f, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { ...form };

    try {
      if (editing) {
        await fetch(`${API_URL}/${form.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        setCars((prev) =>
          prev.map((c) => (c.id === form.id ? { ...form } : c))
        );
      } else {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const newCar = await res.json();
        setCars((prev) => [newCar, ...prev]);
      }
      resetForm();
    } catch (err) {
      console.error("Error saving car:", err);
      alert("Failed to save car.");
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this car?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setCars((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4 text-center">Car Collection</h3>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-md-3">
                <input
                  className="form-control form-control-sm"
                  placeholder="Model"
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="Brand"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="Year"
                  type="number"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="Price"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  type="file"
                  accept="image/*"
                  className="form-control form-control-sm"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                />
              </div>
              <div className="col-md-1 d-grid">
                <button className={`btn ${editing ? "btn-warning" : "btn-primary"} btn-sm`} type="submit">
                  {editing ? "Save" : "Add"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {cars.length === 0 ? (
        <p className="text-center">No cars added yet.</p>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
          {cars.map((c) => (
            <div className="col" key={c.id}>
              <div className="card h-100 shadow-sm">
                {c.photo && (
                  <img src={c.photo} className="card-img-top" alt={c.model} style={{ height: "250px", objectFit: "cover" }} />
                )}
                <div className="card-body">
                  <h5 className="text-center">{c.model}</h5>
                  <p className="text-center"><small className="text-muted">{c.brand}</small></p>
                  <p className="text-center">Year: {c.year || "-"} • Price: {c.price || "-"}</p>

                  <div className="d-flex justify-content-center gap-2">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => handleEdit(c)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
