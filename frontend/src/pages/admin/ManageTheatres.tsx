import { useState } from "react";
import { useDemo } from "../../context/DemoContext";

export default function ManageTheatres() {
  const { theatres, setTheatres, shows, setShows } = useDemo();
  const [editing, setEditing] = useState("");
  const [error, setError] = useState("");
  return <div className="admin-grid">
    <form className="panel form-stack" key={editing} onSubmit={(event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const name = String(new FormData(form).get("name") || "").trim();
      if (!name || theatres.some((theatre) => theatre !== editing && theatre.toLowerCase() === name.toLowerCase())) {
        setError("Enter a unique theatre name.");
        return;
      }
      setTheatres(editing ? theatres.map((theatre) => theatre === editing ? name : theatre) : [...theatres, name]);
      if (editing) setShows(shows.map((show) => show.theatre === editing ? { ...show, theatre: name } : show));
      setError("");
      setEditing("");
      form.reset();
    }}>
      <h2>{editing ? "Edit theatre" : "Add a theatre"}</h2>
      <label>Theatre name <input name="name" defaultValue={editing} required /></label>
      {error && <p role="alert" className="notice">{error}</p>}
      <div className="choices"><button className="button primary">Save theatre</button>
        {editing && <button type="button" className="button ghost" onClick={() => { setEditing(""); setError(""); }}>Cancel</button>}</div>
    </form>
    <div>{theatres.map((theatre) => <div className="panel admin-row" key={theatre}>
      <h3>{theatre}</h3><div className="choices">
        <button className="button ghost small" onClick={() => { setEditing(theatre); setError(""); }}>Edit</button>
        <button className="button ghost small" onClick={() => {
          if (!window.confirm(`Remove ${theatre} and its showtimes from the demo?`)) return;
          setShows(shows.filter((show) => show.theatre !== theatre));
          setTheatres(theatres.filter((item) => item !== theatre));
          if (editing === theatre) { setEditing(""); setError(""); }
        }}>Remove</button>
      </div>
    </div>)}</div>
  </div>;
}
