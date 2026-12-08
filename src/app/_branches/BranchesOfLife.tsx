// Retired homepage, kept out of routing by the _ prefix. Restore by rendering
// it from src/app/page.tsx (or a new route).

const branches = [
  { label: "Mind", x: 80 },
  { label: "Body", x: 240 },
  { label: "Spirit", x: 400 },
  { label: "Heart", x: 560 },
  { label: "Work", x: 720, href: "/coaching/" },
];

const root = { x: 400, y: 380 };
const branchY = 120;

const BranchesOfLife = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 px-6 py-16">
      <h1 className="font-serif text-4xl md:text-6xl text-center text-balance">
        welcome to my branches of life
      </h1>

      <svg
        viewBox="0 0 800 460"
        role="group"
        aria-label="Graph of five branches — Mind, Body, Spirit, Heart, and Work — growing from a single root node labeled Time"
        className="w-full max-w-3xl"
      >
        {branches.map(({ label, x, href }) => {
          const node = (
            <>
              <path
                d={`M ${root.x} ${root.y} C ${root.x} ${root.y - 120}, ${x} ${
                  branchY + 120
                }, ${x} ${branchY}`}
                fill="none"
                stroke="#a8a29e"
                strokeWidth="2"
              />
              <circle cx={x} cy={branchY} r="8" fill="#d97706" />
              <text
                x={x}
                y={branchY - 24}
                textAnchor="middle"
                fill="#1c1917"
                className={`font-serif${
                  href ? " transition-colors group-hover:fill-amber-700" : ""
                }`}
                fontSize="22"
              >
                {label}
              </text>
            </>
          );

          return href ? (
            <a key={label} href={href} className="group">
              {node}
            </a>
          ) : (
            <g key={label}>{node}</g>
          );
        })}

        <circle cx={root.x} cy={root.y} r="12" fill="#44403c" />
        <text
          x={root.x}
          y={root.y + 40}
          textAnchor="middle"
          fill="#78716c"
          className="font-serif"
          fontSize="20"
        >
          Time
        </text>
      </svg>
    </main>
  );
};

export default BranchesOfLife;
