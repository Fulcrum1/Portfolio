import { TOPO_PATHS } from "@/lib/topo";

/** Decorative contour lines behind the hero, like a topographic map. */
export function Topo() {
  return (
    <div className="deco" aria-hidden="true">
      <svg className="topo" viewBox="0 0 1400 900" preserveAspectRatio="xMaxYMid slice">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          {TOPO_PATHS.map((d, i) => <path key={i} d={d} />)}
        </g>
      </svg>
    </div>
  );
}
