import { statistics } from "@/data/portfolio";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The three headline numbers, separated by hairlines. Shared by the home
 * and about pages so the figures read identically everywhere.
 */
export function MetricsBand() {
  return (
    <section
      aria-label="Key numbers"
      className="mx-auto w-full max-w-[1200px] px-5 sm:px-8"
    >
      <div className="grid grid-cols-1 divide-y divide-line sm:border-x sm:border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {statistics.map((stat) => (
          <Reveal key={stat.label} className="px-6 py-10 sm:px-10 sm:py-14">
            <p className="font-display text-6xl leading-none text-paper sm:text-7xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
