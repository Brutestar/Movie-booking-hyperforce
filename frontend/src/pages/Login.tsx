import { useState } from "react";
import { getJson, hasCatalogApi } from "../services/api";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDemo } from "../context/DemoContext";

export default function Login({ register = false }: { register?: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { setProfile } = useDemo();
  const requested = location.state?.returnTo;
  const returnTo = typeof requested === "string" && requested.startsWith("/") && !requested.startsWith("//") ? requested : "/";
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const title = register ? "Create profile" : "Sign in";
  return <main className="shell page"><form className="panel auth-form" onSubmit={async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim().toLowerCase();
    const name = String(data.get("name") || "").trim() || email.split("@")[0];
    if (hasCatalogApi) {
      setBusy(true);
      try {
        const password = data.get("password");
        if (register) await getJson("/api/users/register", {
          fullName: name, phoneNumber: data.get("phone"), email, password,
        });
        const user = await getJson<{ token: string; fullName: string; role: string }>(
          "/api/auth/login", { email, password });
        sessionStorage.setItem("hf.token", user.token);
        setProfile({ name: user.fullName, email, role: user.role === "ADMIN" ? "admin" : "customer" });
      } catch (err) {
        setBusy(false);
        setError(String(err));
        return;
      }
    } else setProfile({ name, email, role: "customer" });
    navigate(returnTo, { replace: true });
  }}>
    <h1>{title}</h1>
    {error && <p role="alert">{error}</p>}
    {register && <label>Name <input name="name" required maxLength={80} autoComplete="off" /></label>}
    <label>Email <input type="email" name="email" required placeholder="student@example.com" autoComplete="off" /></label>
    {hasCatalogApi && register && <label>Mobile number<input name="phone" type="tel" pattern="[6-9][0-9]{9}" required /></label>}
    {hasCatalogApi && <label>Password<input type="password" name="password" minLength={8} maxLength={72} required autoComplete={register ? "new-password" : "current-password"} /></label>}
    <button className="button primary" type="submit" disabled={busy}>{register ? "Create profile" : "Sign in"}</button>
    <Link className="text-link" to={register ? "/login" : "/register"} state={{ returnTo }}>
      {register ? "Already have a profile?" : "Create a profile"}
    </Link>
    {!hasCatalogApi && <button type="button" className="button ghost" onClick={() => {
      setProfile({ name: "Demo Admin", email: "admin@example.com", role: "admin" });
      navigate("/admin");
    }}>Open admin demo</button>}
  </form></main>;
}
