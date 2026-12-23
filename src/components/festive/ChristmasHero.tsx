import styles from "./ChristmasHero.module.css";

const ornaments = [
  { x: 104, y: 107, color: "#ce203c" },
  { x: 312, y: 160, color: "#087159" },
  { x: 510, y: 117, color: "#ce203c" },
];

// Height of the quadratic light string at each attachment point.
function stringY(x: number) {
  return 90 - 84 * ((x - 300) / 290) ** 2;
}

export function ChristmasSky() {
  return (
    <div className={`${styles.sky} theme-keep`} aria-hidden>
      <div className={styles.snow} />
      <svg className={styles.garland} viewBox="0 0 600 240" fill="none">
        <defs>
          <path id="xmas-star" d="M0-23 6-7 23-6 10 5 14 22 0 13-14 22-10 5-23-6-6-7Z" fill="#ffcb42" />
          <g id="xmas-flake" stroke="#fff6dd" strokeWidth="3" strokeLinecap="round">
            {[0, 60, 120].map(angle => (
              <path key={angle} transform={`rotate(${angle})`} d="M0-22V22M-6-16 0-10 6-16M-6 16 0 10 6 16" />
            ))}
          </g>
        </defs>
        <g stroke="#193c39" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M10 6 Q300 174 590 6" />
          <circle cx="10" cy="6" r="5" fill="#ce203c" />
          <circle cx="590" cy="6" r="5" fill="#ce203c" />
          {ornaments.map(({ x, y, color }) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d={`M0 ${stringY(x) - y}V0`} />
              <rect x="-9" y="-7" width="18" height="14" rx="3" fill="#ffc742" />
              <circle cy="37" r="35" fill={color} />
              <path d="M-32 48Q-12 77 19 51T18 7A34 34 0 1 1-32 48" fill="#200329" opacity=".16" stroke="none" />
              <use href="#xmas-flake" y="37" />
              <path d="M-25 26Q-22 18-15 15" stroke="white" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
          <path d="M203 80v44M412 77v57" />
          <use href="#xmas-star" x="203" y="134" />
          <use href="#xmas-star" x="412" y="145" />
          {Array.from({ length: 14 }, (_, i) => {
            const x = 40 + i * 40;
            const y = stringY(x);
            return (
              <g key={x} transform={`translate(${x} ${y}) rotate(${(x - 300) / 9})`}>
                <path d="M0 0V7" />
                <ellipse cy="13" rx="5" ry="8" fill={["#ffcf49", "#ef3647", "#39bc8b"][i % 3]} />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export function ChristmasRoadside() {
  return (
    <div className={`${styles.roadside} theme-keep`} aria-hidden>
      <div className={styles.grove} />
      <div className={styles.fir} />
    </div>
  );
}

export function SantaHat() {
  return (
    <svg className={`${styles.hat} theme-keep`} viewBox="0 0 126 92" aria-hidden>
      <g stroke="#291b30" strokeWidth="3" strokeLinejoin="round">
        <path fill="#de2036" d="M12 51Q34-13 77 7Q95 16 114 61L41 70 53 37Q30 59 12 51Z" />
        <path fill="#ac1530" stroke="none" d="M53 37Q67 22 81 24Q59 34 62 57L45 60Z" />
        <path fill="#fffaf0" d="M36 64Q34 54 47 54Q79 44 114 54Q126 55 123 71Q122 80 111 78Q81 72 47 80Q35 83 36 64Z" />
        <circle cx="17" cy="54" r="15" fill="#fffaf0" />
      </g>
    </svg>
  );
}

export function SantaDriver() {
  return (
    <svg className={`${styles.santa} theme-keep`} viewBox="0 0 112 64" aria-hidden>
      <g stroke="#391627" strokeWidth="1.8" strokeLinejoin="round">
        {/* Extend the dark cab interior behind the steering wheel. */}
        <path fill="#27373b" stroke="none" d="M34 5H64L85 37V63H34Z" />
        <path fill="#211d29" d="M94 28Q108 24 110 38V68H84Z" />
        <path fill="#ac1429" d="M78 48L48 26 40 36 71 60Z" />
        <path fill="#e61b30" d="M62 68Q66 43 82 40Q102 38 106 68Z" />
        <g data-driver-head className={styles.head}>
          <path fill="#fff9e8" d="M67 27Q59 37 68 50Q70 56 80 59Q98 53 99 32L92 21Z" />
          <path fill="#ffb07a" d="M68 21L90 23 86 36Q79 42 66 36Z" />
          <path fill="#ed1330" d="M64 22Q72-5 94 9L104 25 89 20 88 26Z" />
          <circle cx="102" cy="25" r="5" fill="#fff" />
          <path fill="#fff" d="M63 18Q76 13 94 19Q99 21 94 28Q78 22 63 27Q59 24 63 18Z" />
          <g className={styles.eyes} fill="#231523" stroke="none">
            <ellipse cx="70" cy="30" rx="2" ry="2.6" />
            <ellipse cx="79" cy="30" rx="2.2" ry="2.8" />
          </g>
          <path fill="#a21327" d="M69 42Q73 51 79 42Z" />
          <path fill="white" d="M69 35Q62 34 60 41Q66 45 70 40Q78 47 86 40Q79 34 69 35Z" />
          <ellipse cx="68" cy="35" rx="5" ry="3.6" fill="#ff8065" />
        </g>
        <g className={styles.steering}>
          <g transform="translate(48 45) rotate(-20) scale(.6 1)">
            <circle r="20" strokeWidth="7" stroke="#150f15" fill="none" />
            <circle r="20" stroke="#99623b" fill="none" />
            <g className={styles.spokes} stroke="#bda380" strokeWidth="3">
              <path d="M-19-5L0 0 19-5M0 0V19" fill="none" />
              <circle r="3.5" fill="#c4a47c" />
            </g>
          </g>
          <g className={styles.farHand}>
            <path fill="#0a7456" d="M46 23L55 29 50 39 41 34Z" />
            <path fill="#fffbed" d="M48 25Q45 18 38 19Q32 20 33 27L34 31Q35 35 41 34Q48 39 50 34Q52 31 47 29Z" />
            <path d="M37 25L38 29M41 24L42 28" stroke="#a6816b" strokeWidth="1.2" />
          </g>
          <g className={styles.arm}>
            <path fill="#e31a31" d="M96 56Q95 48 83 50L66 46 60 58 83 68Q96 68 96 56Z" />
            <path fill="#0a7456" d="M65 44L73 47 68 61 59 58Z" />
            <path fill="#fffbed" d="M62 45Q61 38 56 39Q53 40 54 44Q46 42 46 48Q45 56 52 58Q58 60 63 55L66 48Z" />
            <path d="M48 48L53 49M48 52L53 53" stroke="#a6816b" strokeWidth="1.2" />
          </g>
        </g>
      </g>
    </svg>
  );
}

// Back to front. Distances are percentages of the truck width.
const wrapping = [
  ["#dd153b", "#ffd452"], ["#ffbd29", "#bf1234"], ["#08775c", "#ffe294"],
  ["#b52066", "#ffefbc"], ["#175b9e", "#ffd048"], ["#2cb7a1", "#b51235"],
  ["#7440a3", "#ffe2a5"], ["#fff0ca", "#d71940"],
];

const PRESENTS = [
  // Centre, elevation, width, tilt and wrapping colour.
  [39.5, 3.6, 6, -7, 2], [45.5, 4, 6.5, 4, 3], [51.5, 4.6, 6, -6, 1],
  [57.5, 4, 6.5, 6, 0], [63.5, 5, 7, -5, 4], [69.5, 4.5, 6.5, 7, 7],
  [75.5, 4, 6, -6, 3], [81.5, 4.5, 6.5, 4, 5], [87.5, 4, 6, -6, 1],
  [93.5, 3.5, 6, 5, 0],
  [37, 0, 6, -2, 0], [43, 0, 6.5, 3, 5], [49, 0, 6, -3, 7],
  [55, 0, 6.5, 0, 6], [61, 0, 6, -2, 1], [67, 0, 6.5, 4, 2],
  [73, 0, 6, -3, 0], [79, 0, 6.5, 2, 4], [85, 0, 6, -4, 3],
  [91, 0, 6.5, 3, 5], [96, 0, 5, -2, 1],
].map(([x, elevation, width, tilt, paper]) => ({
  x, elevation, width, tilt, color: wrapping[paper][0], ribbon: wrapping[paper][1],
}));

export function GiftCargo() {
  return (
    <div className={`${styles.presents} theme-keep`} aria-hidden>
      {PRESENTS.map(({ x, elevation, width, tilt, color, ribbon }) => (
        <svg
          key={`${x}-${elevation}`}
          className={styles.present}
          style={{
            left: `${x}%`,
            bottom: `calc(90% + var(--truck-w) * ${elevation / 100})`,
            width: `${width}%`,
            rotate: `${tilt}deg`,
          }}
          viewBox="0 0 100 110"
          fill={color} stroke="#242035" strokeWidth="3" strokeLinejoin="round">
          <rect x="7" y="42" width="86" height="66" rx="4" />
          <path fill={ribbon} d="M40 46H60V108H40Z" />
          <path d="M9 49H91V61H9Z" fill="#21122d" opacity=".22" stroke="none" />
          {x % 3 === 0 ? (
            <path d="M8 76H92" stroke={ribbon} strokeWidth="10" />
          ) : (
            <path d="M19 72H29M24 67V77M70 91H80M75 86V96" stroke="#fffce0" strokeLinecap="round" />
          )}
          <g data-gift-lid>
            <path fill={ribbon} d="M50 34C-19 30 21-29 50 29C75-28 118 30 50 34Z" />
            <path d="M48 31Q35 17 25 16M52 31Q64 17 75 16" fill="none" />
            <rect x="2" y="31" width="96" height="21" rx="4" />
            <rect x="39" y="31" width="22" height="21" fill={ribbon} />
            <circle cx="50" cy="28" r="8" fill={ribbon} />
          </g>
        </svg>
      ))}
    </div>
  );
}
