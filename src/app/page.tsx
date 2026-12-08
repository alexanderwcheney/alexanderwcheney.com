import Link from "next/link";

// GitHub Pages can't do server redirects, so the static homepage sends
// visitors to /coaching with a meta refresh.
const Home = () => {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <meta httpEquiv="refresh" content="0; url=/coaching/" />
      <link rel="canonical" href="https://alexanderwcheney.com/coaching/" />
      <Link
        href="/coaching/"
        className="font-serif text-lg text-stone-700 hover:text-amber-700"
      >
        Continue to coaching →
      </Link>
    </main>
  );
};

export default Home;
