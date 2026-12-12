import { nuqta, ring, tooth } from "@/config/logo";

/**
 * One drawing per service, all in the brand's line-and-dot language.
 * Decorative: the service text carries the meaning.
 */
const oud = "var(--color-oud)";
const plaster = "var(--color-plaster)";
const firuz = "var(--color-firuz)";

/** Many possible uses, and the route through the few worth doing. */
function Consulting() {
  const route = [
    [0, 4],
    [3, 4],
    [3, 1],
    [7, 1],
    [7, 3],
    [11, 3],
  ];
  const at = (c: number, r: number) => [60 + c * 62, 52 + r * 64] as const;
  const onRoute = (c: number, r: number) =>
    route.some(([c1, r1], i) => {
      const [c2, r2] = route[i + 1] ?? [c1, r1];
      return c >= Math.min(c1, c2) && c <= Math.max(c1, c2) && r >= Math.min(r1, r2) && r <= Math.max(r1, r2);
    });
  const picked = new Set(route.map(([c, r]) => `${c}-${r}`));
  return (
    <>
      <polyline
        points={route.map(([c, r]) => at(c, r).join(",")).join(" ")}
        fill="none"
        stroke={oud}
        strokeWidth={12}
        strokeLinejoin="miter"
      />
      {Array.from({ length: 12 * 5 }, (_, i) => {
        const c = i % 12;
        const r = Math.floor(i / 12);
        const [x, y] = at(c, r);
        return picked.has(`${c}-${r}`) ? (
          <path key={i} d={nuqta(x, y, 24)} fill={firuz} stroke={oud} strokeWidth={6} />
        ) : onRoute(c, r) ? null : (
          <path key={i} d={nuqta(x, y, 10)} fill="none" stroke={oud} strokeWidth={3} opacity={0.55} />
        );
      })}
    </>
  );
}

/** A conversation comes in, the agent decides, and one branch leads to a person. */
function Implementation() {
  return (
    <>
      <g fill="none" stroke={plaster} strokeWidth={24}>
        <path d="M0 180H226" />
        <path d={ring(290, 180, 68)} />
        <path d="M352 180H440V112Q440 84 468 84H640" />
        <path d="M440 168V262Q440 290 468 290H610" />
        <path d={ring(640, 290, 34)} />
      </g>
      <path d={nuqta(290, 180, 24)} fill={firuz} />
      <path d={nuqta(694, 84, 34)} fill={firuz} />
      <g fill={plaster}>
        <path d={tooth(70, 112, 180, 24)} />
        <path d={tooth(120, 84, 180, 24)} />
        <path d={tooth(170, 128, 180, 24)} />
      </g>
    </>
  );
}

/** Two systems, cut to fit each other. */
function Integration() {
  const xs = [40, 150, 260, 370, 480, 590, 700];
  return (
    <>
      <path d="M-10 40H810" stroke={firuz} strokeWidth={56} />
      <path d="M-10 320H810" stroke={oud} strokeWidth={56} />
      {xs.map((x, i) => (
        <g key={x}>
          <path d={tooth(x, 100 + (i % 3) * 18, 320, 34)} fill={oud} />
          <path d={tooth(x + 55, 100 + ((i + 1) % 3) * 18, 320, 34)} fill={firuz} transform={`rotate(180 ${x + 55} 180)`} />
        </g>
      ))}
    </>
  );
}

/** Everything looks done. One is not. */
function Quality() {
  return (
    <>
      {Array.from({ length: 9 * 4 }, (_, i) => {
        const c = i % 9;
        const r = Math.floor(i / 9);
        const x = 72 + c * 82;
        const y = 54 + r * 84;
        // Clear the dots the lens and its stem would touch.
        if (Math.hypot(x - 482, y - 222) < 130) return null;
        return <path key={i} d={nuqta(x, y, 25)} fill={oud} />;
      })}
      <path d={ring(482, 222, 82)} fill="none" stroke={plaster} strokeWidth={24} />
      <path d="M564 222V380" stroke={plaster} strokeWidth={24} />
      <path d={nuqta(482, 222, 25)} fill="none" stroke={oud} strokeWidth={7} />
    </>
  );
}

/** Work that keeps coming round. */
function Managed() {
  const dots = 16;
  return (
    <>
      <path d={ring(400, 180, 92)} fill="none" stroke={plaster} strokeWidth={24} />
      <path d="M492 180V290Q492 326 456 326H0" fill="none" stroke={plaster} strokeWidth={24} />
      {Array.from({ length: dots }, (_, i) => {
        const a = (i / dots) * Math.PI * 2 - Math.PI / 2;
        // Leave room where the line leaves the ring.
        if (a > 0.1 && a < 2.3) return null;
        return <path key={i} d={nuqta(400 + 146 * Math.cos(a), 180 + 146 * Math.sin(a), 17)} fill={firuz} />;
      })}
      <path d={nuqta(400, 180, 34)} fill={firuz} />
    </>
  );
}

const art = {
  consulting: { Drawing: Consulting, field: "bg-firuz-pale" },
  implementation: { Drawing: Implementation, field: "bg-oud" },
  integration: { Drawing: Integration, field: "bg-chalk" },
  qa: { Drawing: Quality, field: "bg-firuz" },
  managed: { Drawing: Managed, field: "bg-firuz-deep" },
} as const;

export function ServiceArt({ id }: { id: string }) {
  const entry = art[id as keyof typeof art];
  if (!entry) return null;
  const { Drawing, field } = entry;
  return (
    <div className={`overflow-hidden ${field}`}>
      <svg viewBox="0 0 800 360" className="block w-full rtl:-scale-x-100" aria-hidden="true" focusable="false">
        <Drawing />
      </svg>
    </div>
  );
}
