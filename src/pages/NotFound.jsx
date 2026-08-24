import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you're looking for doesn't exist." canonicalPath="/404" />
      <section className="section flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Page Not Found</h1>
        <p className="text-ink-soft">The page you're looking for doesn't exist or may have moved.</p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </section>
    </>
  );
}
