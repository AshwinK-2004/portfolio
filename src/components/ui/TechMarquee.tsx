import React from 'react';

const coreTechnologies = [
  'Next.js',
  'React',
  'TypeScript',
  'Python',
  'Java',
  'C++',
  'MySQL',
  'Tailwind CSS',
  'Scikit-Learn',
  'Pandas',
  'Node.js',
  'REST APIs',
  'ESP32',
  'Arduino',
  'Git',
];

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {coreTechnologies.map((tech, index) => (
        <li
          key={hidden ? `dup-${tech}` : tech}
          className="glass-pill inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              index % 5 === 4
                ? 'bg-[#b45309] dark:bg-amber-400'
                : 'bg-[#047857] dark:bg-emerald-400'
            }`}
          />
          <span>{tech}</span>
        </li>
      ))}
    </ul>
  );
}

export function TechMarquee() {
  return (
    <div
      role="region"
      aria-label="Core technologies marquee"
      className="group/marquee relative mt-8 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        <MarqueeList />
        <MarqueeList hidden />
      </div>
    </div>
  );
}
