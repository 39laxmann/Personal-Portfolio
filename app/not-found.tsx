import Link from "next/link";
export default function NotFound() { return <div className="panel not-found"><span className="badge">404</span><h1>Page not found</h1><p>The page you’re looking for doesn’t exist or isn’t published.</p><Link className="button button-primary" href="/">Go home</Link></div>; }
