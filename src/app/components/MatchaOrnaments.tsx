import type {CSSProperties} from 'react';

interface OrnamentProps {
  className?: string;
  style?: CSSProperties;
}

export function MatchaBranchSvg({className, style}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M14 12C24 44 46 68 84 88C101 97 118 102 128 104"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M38 46C34 24 46 12 66 10C66 28 54 44 38 46Z"
        fill="var(--pale)"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 43C48 31 56 21 63 14"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M66 76C62 56 78 40 100 40C98 62 84 76 66 76Z"
        fill="var(--soft)"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M68 74C78 63 87 53 96 44"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M52 62C30 62 18 76 18 96C36 96 50 82 52 62Z"
        fill="var(--pale)"
        fillOpacity="0.38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M50 64C40 74 30 84 22 92"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="112" cy="78" r="2.6" fill="var(--accent)" fillOpacity="0.65" />
      <circle cx="96" cy="112" r="2" fill="currentColor" fillOpacity="0.45" />
      <circle cx="28" cy="114" r="1.8" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}

export function MatchaChawanSvg({className, style}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 150 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Rising steam wisps */}
      <path
        className="matcha-steam s1"
        d="M56 36C52 28 60 22 56 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="matcha-steam s2"
        d="M78 34C74 25 83 18 78 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="matcha-steam s3"
        d="M99 38C96 31 103 25 99 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Bamboo chashaku scoop resting across bowl rim */}
      <path
        d="M28 45L114 54C120 54.5 123 51 121 47"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Frothy matcha top */}
      <ellipse
        cx="75"
        cy="56"
        rx="41"
        ry="10"
        fill="var(--pale)"
        fillOpacity="0.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M54 56C63 53 84 53 95 57"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />

      {/* Ceramic chawan bowl body */}
      <path
        d="M34 56C34 86 50 102 75 102C100 102 116 86 116 56"
        fill="var(--surface)"
        fillOpacity="0.55"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Foot ring (kodai) */}
      <path
        d="M56 100L59 109H91L94 100"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Matcha micro-foam specks */}
      <circle cx="44" cy="48" r="2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="126" cy="70" r="2.5" fill="var(--accent)" fillOpacity="0.55" />
    </svg>
  );
}

export function MatchaChasenSvg({className, style}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g transform="rotate(14 60 70)">
        {/* Bamboo handle */}
        <rect
          x="49"
          y="88"
          width="22"
          height="32"
          rx="6"
          fill="var(--pale)"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <line
          x1="49"
          y1="96"
          x2="71"
          y2="96"
          stroke="var(--accent)"
          strokeWidth="1.8"
        />
        <line
          x1="49"
          y1="101"
          x2="71"
          y2="101"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        {/* Whisk tines */}
        <path
          d="M49 88C34 72 30 46 39 27C43 20 50 20 52 27"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M71 88C86 72 90 46 81 27C77 20 70 20 68 27"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M54 88C44 69 42 46 49 26C52 19 57 20 58 27"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M66 88C76 69 78 46 71 26C68 19 63 20 62 27"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M60 88V23"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* Whisk froth ring */}
        <path
          d="M33 44C42 38 78 38 87 44"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
      </g>
      <circle cx="22" cy="108" r="2.2" fill="var(--accent)" fillOpacity="0.55" />
      <circle cx="96" cy="28" r="2" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}

export function IcedMatchaSvg({className, style}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Straw */}
      <path
        d="M71 22L64 84"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M71 22L83 14"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Glass silhouette */}
      <path
        d="M36 38H84L77 116C76.5 120 73 123 68 123H52C47 123 43.5 120 43 116L36 38Z"
        fill="var(--surface)"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Top matcha pour layer */}
      <path
        d="M38.5 55C48 52 58 60 68 56C74 53.5 79 54 82 55.5L80 76C71 80 61 73 51 77C45 79 42 78 39.5 76L38.5 55Z"
        fill="var(--pale)"
        fillOpacity="0.65"
      />
      {/* Ice cubes */}
      <rect
        x="45"
        y="46"
        width="14"
        height="13"
        rx="3"
        transform="rotate(-10 45 46)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <rect
        x="63"
        y="48"
        width="13"
        height="12"
        rx="3"
        transform="rotate(11 63 48)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Cream swirl line */}
      <path
        d="M42 94C51 89 65 98 76 92"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
      {/* Floating leaf garnish */}
      <path
        d="M23 50C23 42 29 36 36 36C36 44 30 50 23 50Z"
        fill="var(--pale)"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function MatchaSwirlCrestSvg({className, style}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Concentric whisk ripple */}
      <circle
        cx="55"
        cy="55"
        r="38"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />
      <circle
        cx="55"
        cy="55"
        r="24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      {/* Twin matcha leaves */}
      <path
        d="M55 68C44 58 43 42 55 32C67 42 66 58 55 68Z"
        fill="var(--pale)"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M55 68V38"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M55 72C66 69 75 61 77 50C66 50 57 59 55 72Z"
        fill="var(--soft)"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="30" r="2.2" fill="var(--accent)" fillOpacity="0.6" />
      <circle cx="84" cy="82" r="2" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

export function MatchaTwinLeafIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 20V11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 13C7 13 4 9.5 4 4.5C9 4.5 12 8 12 13Z"
        fill="var(--pale)"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 15C16.8 15 20 11.8 20 7C15.2 7 12 10.2 12 15Z"
        fill="var(--soft)"
        fillOpacity="0.55"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MatchaViewportCorners() {
  return (
    <div className="matcha-viewport-corners" aria-hidden="true">
      <div className="matcha-edge matcha-edge-tl">
        <MatchaBranchSvg />
      </div>
      <div className="matcha-edge matcha-edge-tr">
        <MatchaSwirlCrestSvg />
      </div>
      <div className="matcha-edge matcha-edge-bl">
        <MatchaSwirlCrestSvg />
      </div>
    </div>
  );
}
