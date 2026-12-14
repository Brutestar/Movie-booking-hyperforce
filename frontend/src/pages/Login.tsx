import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDemo } from "../context/DemoContext";

export default function Login({ register = false }: { register?: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { setProfile } = useDemo();
  const requested = location.state?.returnTo;
  const returnTo = typeof requested === "string" && requested.startsWith("/") && !requested.startsWith("//") ? requested : "/";
  const title = register ? "Create a demo profile" : "Demo sign-in";
  return <main className="shell page"><form className="panel auth-form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim().toLowerCase();
    const name = String(data.get("name") || "").trim() || email.split("@")[0];
    setProfile({ name, email, role: "customer" });
    navigate(returnTo, { replace: true });
  }}>
    <h1>{title}</h1>
    <p className="muted">Use a sample email. This profile is stored in this browser for the demo.</p>
    {register && <label>Name <input name="name" required maxLength={80} autoComplete="off" /></label>}
    <label>Demo email <input type="email" name="email" required placeholder="student@example.com" autoComplete="off" /></label>
    <button className="button primary" type="submit">{register ? "Create profile" : "Sign in for demo"}</button>
    <Link className="text-link" to={register ? "/login" : "/register"} state={{ returnTo }}>
      {register ? "Already have a demo profile?" : "Create a demo profile"}
    </Link>
    <button type="button" className="button ghost" onClick={() => {
      setProfile({ name: "Demo Admin", email: "admin@example.com", role: "admin" });
      navigate("/admin");
    }}>Open admin demo</button>
  </form></main>;
}
