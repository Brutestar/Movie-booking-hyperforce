import { Link } from "react-router-dom";

export function Missing({ message }: { message: string }) {
  return <main className="shell page"><div className="panel">
    <h1>{message}</h1><Link className="button primary" to="/">Browse movies</Link>
  </div></main>;
}
