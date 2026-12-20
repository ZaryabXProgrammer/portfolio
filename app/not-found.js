import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main
        id="main-content"
        className="flex w-full flex-1 flex-col items-start justify-center px-6 py-24 sm:px-10 lg:px-16 xl:px-24"
      >
        <p className="font-mono text-sm text-lime-accent">404</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-ink sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          This page does not exist. Return to the portfolio overview to browse
          experience, projects, and academic records.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center rounded-md bg-lime-accent px-5 py-2.5 text-sm font-semibold text-graphite transition-colors hover:bg-lime-soft"
        >
          Return home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
