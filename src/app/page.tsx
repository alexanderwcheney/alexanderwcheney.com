import Image from "next/image";

const projects = [
  {
    name: "WePray",
    description:
      "Turn screen time into prayer time. It locks your most distracting apps until you've prayed.",
    href: "https://joinwepray.com",
    displayUrl: "joinwepray.com",
  },
  {
    name: "100 Coffees",
    description: "Change your life through 100 conversations with new people.",
    href: "https://100coffees.framer.ai/",
    displayUrl: "100coffees.framer.ai",
  },
];

const Home = () => {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-12 px-6 py-16 font-serif">
      <header className="flex flex-col gap-6">
        <Image
          src="/alex.jpg"
          alt="Alex Cheney smiling by the ocean"
          width={160}
          height={160}
          priority
          className="h-32 w-32 rounded-full object-cover md:h-40 md:w-40"
        />
        <h1 className="text-4xl text-balance md:text-5xl">
          Hi, I&apos;m Alex.
        </h1>
        <p className="text-xl leading-relaxed text-stone-700">
          I love a good one-on-one conversation, and I believe in making time
          to be still and look inward. These two projects are about exactly
          that.
        </p>
      </header>

      <ul className="border-b border-stone-200">
        {projects.map(({ name, description, href, displayUrl }) => (
          <li key={href} className="border-t border-stone-200">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 py-6"
            >
              <span className="text-2xl transition-colors group-hover:text-amber-700">
                {name}
              </span>
              <span className="text-lg leading-relaxed text-stone-700">
                {description}
              </span>
              <span className="text-base text-amber-700 underline decoration-amber-700/30 underline-offset-4 transition-colors group-hover:decoration-amber-700">
                {displayUrl}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Home;
