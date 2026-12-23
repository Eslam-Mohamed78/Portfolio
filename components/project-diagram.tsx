// Drawn visuals for work projects, which have no screenshots to show.
// Every label comes from the project descriptions.

const BOX =
  "fill-gray-50 stroke-gray-300 dark:fill-gray-800 dark:stroke-gray-600";
const ACCENT =
  "fill-[#ecebfd] stroke-indigo-500 dark:fill-indigo-950 dark:stroke-indigo-400";
const TEXT = "fill-gray-900 dark:fill-gray-100";
const SUB = "fill-gray-600 dark:fill-gray-300";
const LINE = "fill-none stroke-gray-500 dark:stroke-gray-400";
const HEAD = "fill-gray-500 dark:fill-gray-400";

// arrow heads, pointing down with the tip at (x, y) or up
const down = (x: number, y: number) => `M${x - 5} ${y - 7}h10l-5 7z`;
const up = (x: number, y: number) => `M${x - 5} ${y + 7}h10l-5 -7z`;

function Box({
  y,
  title,
  detail,
  accent,
}: {
  y: number;
  title: string;
  detail?: string;
  accent?: boolean;
}) {
  return (
    <>
      <rect
        x="16"
        y={y}
        width="240"
        height="52"
        rx="14"
        strokeWidth={accent ? 2 : 1}
        className={accent ? ACCENT : BOX}
      />
      <text
        x="136"
        y={y + (detail ? 23 : 31)}
        fontSize="14"
        fontWeight="600"
        className={TEXT}
      >
        {title}
      </text>
      {detail && (
        <text x="136" y={y + 41} fontSize="13" className={SUB}>
          {detail}
        </text>
      )}
    </>
  );
}

function Accounting() {
  return (
    <>
      <Box y={4} title="Express services" detail="existing platform" />
      <path d="M80 62V120 M192 62V120" strokeWidth="1.5" className={LINE} />
      <path
        d={`${up(80, 58)} ${down(80, 124)} ${up(192, 58)} ${down(192, 124)}`}
        className={HEAD}
      />
      <text x="80" y="96" fontSize="13" className={TEXT} textAnchor="end" dx="-10">
        REST
      </text>
      <text x="192" y="88" fontSize="13" className={TEXT} textAnchor="end" dx="-10">
        Bull on
      </text>
      <text x="192" y="104" fontSize="13" className={TEXT} textAnchor="end" dx="-10">
        Redis
      </text>
      <Box y={128} title="Accounting service" detail="NestJS" accent />
      <path d="M136 182V214" strokeWidth="1.5" className={LINE} />
      <path d={down(136, 218)} className={HEAD} />
      <Box y={222} title="MongoDB" />
    </>
  );
}

const STEPS = [
  "Register",
  "Compliance checks",
  "Build and hash",
  "Sign",
  "Submit",
];

function Zatca() {
  return (
    <>
      <path d="M40 30V250" strokeWidth="2" className={LINE} />
      {STEPS.map((step, index) => {
        const y = 8 + index * 55;
        const last = index === STEPS.length - 1;

        return (
          <g key={step}>
            <rect
              x="18"
              y={y}
              width="236"
              height="44"
              rx="22"
              className={last ? ACCENT : BOX}
            />
            <circle
              cx="40"
              cy={y + 22}
              r="13"
              className="fill-gray-900 dark:fill-gray-100"
            />
            <text
              x="40"
              y={y + 26.5}
              fontSize="13"
              fontWeight="700"
              className="fill-white dark:fill-gray-900"
            >
              {index + 1}
            </text>
            <text
              x="64"
              y={y + 27}
              fontSize="14"
              fontWeight="600"
              textAnchor="start"
              className={TEXT}
            >
              {step}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Tracking() {
  return (
    <>
      {[62, 136, 210].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 46C${x - 8} 36 ${x - 15} 28 ${x - 15} 19a15 15 0 0 1 30 0c0 9-7 17-15 27z`}
            className={ACCENT}
          />
          <circle cx={x} cy="19" r="5" className={HEAD} />
        </g>
      ))}
      <text x="136" y="66" fontSize="14" fontWeight="600" className={TEXT}>
        Riders
      </text>
      <path d="M136 76V116" strokeWidth="1.5" className={LINE} />
      <path d={down(136, 120)} className={HEAD} />
      <text x="146" y="101" fontSize="13" textAnchor="start" className={SUB}>
        locations
      </text>
      <rect
        x="16"
        y="124"
        width="240"
        height="72"
        rx="14"
        strokeWidth="2"
        className={ACCENT}
      />
      <text x="136" y="148" fontSize="14" fontWeight="600" className={TEXT}>
        Tracking server
      </text>
      <text x="136" y="167" fontSize="13" className={SUB}>
        NestJS, Socket.IO
      </text>
      <text x="136" y="185" fontSize="13" className={SUB}>
        detects rider status
      </text>
      <path d="M136 196V228" strokeWidth="1.5" className={LINE} />
      <path d={down(136, 232)} className={HEAD} />
      <Box y={236} title="Real-time updates" />
    </>
  );
}

const diagrams = {
  accounting: {
    Drawing: Accounting,
    height: 278,
    label:
      "Diagram: the existing Express services sync with the NestJS accounting service through REST APIs and Bull queues on Redis. The accounting service stores its data in MongoDB.",
  },
  zatca: {
    Drawing: Zatca,
    height: 280,
    label:
      "Diagram of the five integration steps: register, compliance checks, build and hash, sign, submit.",
  },
  tracking: {
    Drawing: Tracking,
    height: 292,
    label:
      "Diagram: rider locations go into the tracking server, built with NestJS and Socket.IO, which detects rider status and sends updates in real time.",
  },
};

export default function ProjectDiagram({
  kind,
}: {
  kind: keyof typeof diagrams;
}) {
  const { Drawing, height, label } = diagrams[kind];

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 272 ${height}`}
      textAnchor="middle"
      className="block h-auto w-full"
    >
      <Drawing />
    </svg>
  );
}
