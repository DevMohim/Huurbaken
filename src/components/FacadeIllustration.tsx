const COLUMN_X = [100, 210, 320, 430];
const FLOOR_Y = [96, 200, 304];
const LIT_WINDOWS = new Set(["0-1", "2-3"]);
const RAILING_X = [212, 234, 256, 278, 300, 322, 344, 366, 388];

/**
 * Stylised German Altbau facade (line art). Decorative – screen readers
 * receive the surrounding caption instead.
 */
export function FacadeIllustration() {
  return (
    <svg
      viewBox="0 0 600 520"
      className="block h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* Pavement and ground line */}
      <rect x="0" y="480" width="600" height="40" fill="#E2E8F0" />
      <line
        x1="24"
        y1="480"
        x2="576"
        y2="480"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Building body */}
      <rect
        x="60"
        y="40"
        width="480"
        height="440"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Floor string courses */}
      {[190, 294, 398].map((y) => (
        <line
          key={y}
          x1="60"
          y1={y}
          x2="540"
          y2={y}
          stroke="#0F172A"
          strokeWidth="1.5"
          opacity="0.3"
        />
      ))}

      {/* Windows: three upper floors */}
      {FLOOR_Y.map((y, floor) =>
        COLUMN_X.map((x, column) => (
          <g key={`${floor}-${column}`}>
            <rect
              x={x}
              y={y}
              width="70"
              height="80"
              fill={LIT_WINDOWS.has(`${floor}-${column}`) ? "#FED7AA" : "#E2E8F0"}
              stroke="#0F172A"
              strokeWidth="3"
            />
            <line
              x1={x + 35}
              y1={y}
              x2={x + 35}
              y2={y + 80}
              stroke="#0F172A"
              strokeWidth="2"
            />
            <line
              x1={x}
              y1={y + 32}
              x2={x + 70}
              y2={y + 32}
              stroke="#0F172A"
              strokeWidth="2"
            />
            <rect x={x - 4} y={y + 80} width="78" height="6" fill="#0F172A" />
          </g>
        )),
      )}

      {/* Balcony on the piano nobile */}
      <rect x="204" y="280" width="192" height="7" fill="#0F172A" />
      <rect x="206" y="251" width="188" height="5" fill="#0F172A" />
      {RAILING_X.map((x) => (
        <rect key={x} x={x} y="256" width="3" height="24" fill="#0F172A" />
      ))}

      {/* Ground floor windows */}
      {[100, 430].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="414"
            width="70"
            height="54"
            fill="#E2E8F0"
            stroke="#0F172A"
            strokeWidth="3"
          />
          <line
            x1={x + 35}
            y1="414"
            x2={x + 35}
            y2="468"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <line
            x1={x}
            y1="436"
            x2={x + 70}
            y2="436"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <rect x={x - 4} y="468" width="78" height="6" fill="#0F172A" />
        </g>
      ))}

      {/* Arched entrance */}
      <path
        d="M270 480 V440 A30 30 0 0 1 330 440 V480 Z"
        fill="#C2410C"
        stroke="#0F172A"
        strokeWidth="3"
      />
      <line
        x1="300"
        y1="410"
        x2="300"
        y2="480"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <circle cx="293" cy="454" r="3.5" fill="#0F172A" />
      <circle cx="307" cy="454" r="3.5" fill="#0F172A" />
      <rect
        x="256"
        y="480"
        width="88"
        height="9"
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth="2.5"
      />

      {/* Cornice and parapet */}
      <rect
        x="48"
        y="40"
        width="512"
        height="32"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="3"
      />
      <line
        x1="60"
        y1="80"
        x2="540"
        y2="80"
        stroke="#0F172A"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <rect x="54" y="26" width="492" height="14" fill="#0F172A" />
    </svg>
  );
}
