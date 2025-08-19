import { useEffect, useState } from "react";

const placeholder =
  "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?q=80&w=600&auto=format&fit=crop";

export default function App() {
  const [students, setStudents] = useState(() => {
    // load from localStorage (optional, safe)
    try {
      const saved = localStorage.getItem("students");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    name: "",
    roll: "",
    department: "",
    year: "",
    image: "",
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const addStudent = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.roll.trim()) return;
    setStudents((s) => [
      ...s,
      { ...form, id: Date.now(), image: form.image || placeholder },
    ]);
    setForm({ name: "", roll: "", department: "", year: "", image: "" });
  };

  const deleteStudent = (id) =>
    setStudents((s) => s.filter((x) => x.id !== id));

  return (
    <div className="wrap">
      <header className="hero">
        <h1>Student Directory</h1>
        <p>Quickly add and manage student profiles.</p>
      </header>

      <form className="form" onSubmit={addStudent}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name *"
        />
        <input
          name="roll"
          value={form.roll}
          onChange={handleChange}
          placeholder="Roll No *"
        />
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
        />
        <input
          name="year"
          value={form.year}
          onChange={handleChange}
          placeholder="Year"
        />
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL (optional)"
        />
        <button type="submit">➕ Add Student</button>
      </form>

      <section className="grid">
        {students.length === 0 ? (
          <p className="empty">No students yet. Add your first above 👆</p>
        ) : (
          students.map((s) => (
            <article className="card" key={s.id}>
              <img className="avatar" src={s.image || placeholder} alt={s.name} />
              <h3>{s.name}</h3>
              <div className="meta">
                <span><b>Roll:</b> {s.roll}</span>
                {s.department && <span><b>Dept:</b> {s.department}</span>}
                {s.year && <span><b>Year:</b> {s.year}</span>}
              </div>
              <button className="danger" onClick={() => deleteStudent(s.id)}>
                ❌ Delete
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
