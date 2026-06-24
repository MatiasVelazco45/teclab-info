import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Loop,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  interpolateColors,
  Easing
} from "remotion";
import { brand, careerReel, partnerTags, proofPoints } from "./data.js";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp"
};

const seconds = (value, fps) => Math.round(value * fps);
const valueAt = (frame, fps, start, end, output = [0, 1]) =>
  interpolate(frame, [seconds(start, fps), seconds(end, fps)], output, clamp);
const easeOut = (value) => 1 - Math.pow(1 - value, 4);
const easeInOut = (value) => (value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2);
const splitOpenClipPath = (progress) => {
  const x1 = 50 - progress * 50;
  const x2 = 50 + progress * 50;
  return `polygon(${x1}% 0%, ${x2}% 0%, ${x2}% 100%, ${x1}% 100%)`;
};

const AudioBed = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const fadeIn = valueAt(frame, fps, 0, 1);
  const fadeOut = interpolate(frame, [durationInFrames - seconds(1.2, fps), durationInFrames], [1, 0], clamp);

  return (
    <Loop durationInFrames={durationInFrames}>
      <Audio src={staticFile("audio/calm-corporate.mp3")} volume={Math.min(fadeIn, fadeOut) * 0.16} />
    </Loop>
  );
};

const AudioLoopHelper = ({ audioDuration, fps, globalVolume }) => {
  const frame = useCurrentFrame();
  const fadeIn = valueAt(frame, fps, 0, 1.5);
  const fadeOut = interpolate(frame, [audioDuration - seconds(1.5, fps), audioDuration], [1, 0], clamp);

  return (
    <Audio
      src={staticFile("audio/customer_experience.mp3")}
      volume={Math.min(fadeIn, fadeOut) * globalVolume * 0.05}
    />
  );
};

const CustomerExperienceBed = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const globalFadeOut = interpolate(frame, [durationInFrames - seconds(1.5, fps), durationInFrames], [1, 0], clamp);
  const audioDuration = 915;

  return (
    <Loop durationInFrames={audioDuration}>
      <AudioLoopHelper audioDuration={audioDuration} fps={fps} globalVolume={globalFadeOut} />
    </Loop>
  );
};


const Logo = ({ dark = false, small = false }) => (
  <div className={small ? "logo small" : "logo"}>
    <Img src={staticFile(dark ? "images/teclab-logo-color.png" : "images/teclab-logo-white.png")} />
  </div>
);

const sideCircuitRoutes = [
  { start: 0.1, end: 1.35, nodeIndexes: [-1], points: [[-30, 96], [136, 96], [136, 180], [288, 180], [288, 138], [438, 138]] },
  { start: 0.18, end: 1.58, nodeIndexes: [-2, -1], points: [[-28, 154], [166, 154], [166, 244], [314, 244], [314, 204], [456, 204]] },
  { start: 0.28, end: 1.82, nodeIndexes: [-1], points: [[1950, 92], [1764, 92], [1764, 184], [1608, 184], [1608, 142], [1452, 142]] },
  { start: 0.38, end: 2.04, nodeIndexes: [-2, -1], points: [[1952, 158], [1732, 158], [1732, 244], [1588, 244], [1588, 334], [1452, 334]] },
  { start: 0.54, end: 2.18, nodeIndexes: [-1], points: [[-34, 306], [118, 306], [118, 404], [278, 404], [278, 352], [430, 352]] },
  { start: 0.68, end: 2.4, nodeIndexes: [-2, -1], points: [[-34, 388], [96, 388], [96, 480], [238, 480], [238, 582], [398, 582]] },
  { start: 0.84, end: 2.62, nodeIndexes: [-1], points: [[1954, 326], [1798, 326], [1798, 424], [1642, 424], [1642, 376], [1494, 376]] },
  { start: 0.9, end: 2.72, nodeIndexes: [-1], points: [[1952, 254], [1840, 254], [1840, 292], [1710, 292], [1710, 260], [1604, 260]] },
  { start: 0.98, end: 2.9, nodeIndexes: [-2, -1], points: [[1954, 404], [1812, 404], [1812, 498], [1662, 498], [1662, 610], [1516, 610]] },
  { start: 1.06, end: 2.98, nodeIndexes: [-2, -1], points: [[1952, 466], [1848, 466], [1848, 536], [1718, 536], [1718, 502], [1610, 502]] },
  { start: 1.14, end: 3.08, nodeIndexes: [-1], points: [[-32, 504], [86, 504], [86, 552], [242, 552], [242, 512], [352, 512]] },
  { start: 1.3, end: 3.32, nodeIndexes: [-2, -1], points: [[-32, 596], [112, 596], [112, 646], [256, 646], [256, 606], [356, 606]] },
  { start: 1.48, end: 3.58, nodeIndexes: [-1], points: [[1952, 508], [1818, 508], [1818, 454], [1666, 454], [1666, 496], [1566, 496]] },
  { start: 1.66, end: 3.84, nodeIndexes: [-2, -1], points: [[1952, 620], [1824, 620], [1824, 668], [1682, 668], [1682, 628], [1584, 628]] },
  { start: 1.76, end: 3.94, nodeIndexes: [-1], points: [[1954, 582], [1856, 582], [1856, 548], [1728, 548], [1728, 584], [1624, 584]] },
  { start: 1.84, end: 4.08, nodeIndexes: [-1], points: [[-28, 716], [118, 716], [118, 760], [276, 760], [276, 720], [388, 720]] },
  { start: 2.02, end: 4.34, nodeIndexes: [-2, -1], points: [[-28, 826], [104, 826], [104, 876], [254, 876], [254, 836], [356, 836]] },
  { start: 2.2, end: 4.62, nodeIndexes: [-1], points: [[1950, 724], [1808, 724], [1808, 678], [1654, 678], [1654, 716], [1554, 716]] },
  { start: 2.3, end: 4.74, nodeIndexes: [-1], points: [[1952, 778], [1852, 778], [1852, 740], [1722, 740], [1722, 776], [1620, 776]] },
  { start: 2.38, end: 4.9, nodeIndexes: [-2, -1], points: [[1950, 840], [1812, 840], [1812, 888], [1660, 888], [1660, 848], [1562, 848]] },
  { start: 2.48, end: 5.0, nodeIndexes: [-2, -1], points: [[1954, 882], [1850, 882], [1850, 922], [1718, 922], [1718, 890], [1612, 890]] },
  { start: 2.58, end: 5.18, nodeIndexes: [-1], points: [[-26, 924], [128, 924], [128, 962], [286, 962], [286, 928], [392, 928]] },
  { start: 2.78, end: 5.48, nodeIndexes: [-2, -1], points: [[-26, 1000], [110, 1000], [110, 1032], [250, 1032], [250, 1006], [338, 1006]] },
  { start: 2.98, end: 5.78, nodeIndexes: [-1], points: [[1954, 930], [1800, 930], [1800, 960], [1650, 960], [1650, 924], [1550, 924]] },
  { start: 3.08, end: 5.9, nodeIndexes: [-1], points: [[1952, 970], [1852, 970], [1852, 1002], [1726, 1002], [1726, 974], [1622, 974]] },
  { start: 3.18, end: 6.08, nodeIndexes: [-2, -1], points: [[1954, 1010], [1818, 1010], [1818, 1040], [1680, 1040], [1680, 1008], [1588, 1008]] }
];

const readableCircuitRoutes = [
  { start: 0.18, end: 2.4, nodeIndexes: [-1], points: [[-30, 238], [126, 238], [126, 292], [270, 292], [270, 252], [408, 252]] },
  { start: 0.56, end: 2.8, nodeIndexes: [-2, -1], points: [[1950, 258], [1806, 258], [1806, 318], [1664, 318], [1664, 282], [1538, 282]] },
  { start: 0.68, end: 2.94, nodeIndexes: [-1], points: [[1952, 206], [1838, 206], [1838, 246], [1710, 246], [1710, 214], [1604, 214]] },
  { start: 0.92, end: 3.18, nodeIndexes: [-1], points: [[-34, 362], [108, 362], [108, 426], [252, 426], [252, 386], [388, 386]] },
  { start: 1.18, end: 3.54, nodeIndexes: [-2, -1], points: [[1954, 382], [1818, 382], [1818, 452], [1670, 452], [1670, 414], [1544, 414]] },
  { start: 1.3, end: 3.68, nodeIndexes: [-1], points: [[1952, 452], [1848, 452], [1848, 510], [1724, 510], [1724, 476], [1612, 476]] },
  { start: 1.48, end: 3.92, nodeIndexes: [-1], points: [[-32, 510], [98, 510], [98, 562], [232, 562], [232, 526], [358, 526]] },
  { start: 1.78, end: 4.28, nodeIndexes: [-2, -1], points: [[1952, 522], [1828, 522], [1828, 592], [1682, 592], [1682, 554], [1552, 554]] },
  { start: 1.94, end: 4.44, nodeIndexes: [-1], points: [[1954, 604], [1840, 604], [1840, 656], [1712, 656], [1712, 620], [1604, 620]] },
  { start: 2.08, end: 4.72, nodeIndexes: [-1], points: [[1950, 680], [1812, 680], [1812, 740], [1662, 740], [1662, 704], [1536, 704]] },
  { start: 2.22, end: 4.9, nodeIndexes: [-2, -1], points: [[1952, 754], [1844, 754], [1844, 806], [1716, 806], [1716, 772], [1608, 772]] },
  { start: 2.38, end: 5.08, nodeIndexes: [-2, -1], points: [[1954, 826], [1814, 826], [1814, 884], [1668, 884], [1668, 848], [1540, 848]] },
  { start: 2.52, end: 5.28, nodeIndexes: [-1], points: [[1952, 902], [1842, 902], [1842, 948], [1714, 948], [1714, 916], [1608, 916]] },
  { start: 2.68, end: 5.46, nodeIndexes: [-1], points: [[1950, 978], [1810, 978], [1810, 1030], [1672, 1030], [1672, 994], [1558, 994]] }
];

const circuitModules = [
  { x: 824, y: 338, width: 270, height: 180, side: "both", delay: 0.4 },
  { x: 1218, y: 138, width: 218, height: 162, side: "left", delay: 1.05 },
  { x: 940, y: 616, width: 238, height: 156, side: "both", delay: 1.7 },
  { x: 546, y: 735, width: 190, height: 114, side: "right", delay: 2.25 }
];

const viaPoints = [
  [54, 104], [252, 20], [360, 53], [825, 170], [1400, 56], [1858, 86],
  [152, 371], [716, 380], [979, 303], [1378, 200], [1776, 404], [1892, 538],
  [75, 800], [512, 719], [916, 694], [1264, 860], [1572, 975], [1866, 790],
  [24, 550], [1682, 1018]
];

const microTraces = [
  [[-12, 118], [148, 118], [148, 238], [310, 238], [310, 176], [470, 176]],
  [[-20, 358], [94, 358], [94, 486], [258, 486], [258, 612], [442, 612]],
  [[184, 878], [370, 878], [370, 996], [496, 996]],
  [[1928, 104], [1754, 104], [1754, 230], [1600, 230], [1600, 352], [1434, 352]],
  [[1908, 390], [1810, 390], [1810, 504], [1648, 504], [1648, 630], [1488, 630]],
  [[1726, 866], [1546, 866], [1546, 956], [1398, 956]]
];

const routePath = (points, cornerCut = 0) => {
  if (!cornerCut) {
    return points.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  }

  const pathPoints = [points[0]];

  for (let index = 1; index < points.length - 1; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const next = points[index + 1];
    const incomingX = current[0] - previous[0];
    const incomingY = current[1] - previous[1];
    const outgoingX = next[0] - current[0];
    const outgoingY = next[1] - current[1];
    const isCorner = incomingX * outgoingX + incomingY * outgoingY === 0;

    if (!isCorner) {
      pathPoints.push(current);
      continue;
    }

    const incomingLength = Math.hypot(incomingX, incomingY);
    const outgoingLength = Math.hypot(outgoingX, outgoingY);
    const cut = Math.min(cornerCut, incomingLength / 2, outgoingLength / 2);
    const beforeCorner = [
      current[0] - (incomingX / incomingLength) * cut,
      current[1] - (incomingY / incomingLength) * cut
    ];
    const afterCorner = [
      current[0] + (outgoingX / outgoingLength) * cut,
      current[1] + (outgoingY / outgoingLength) * cut
    ];

    pathPoints.push(beforeCorner, afterCorner);
  }

  pathPoints.push(points[points.length - 1]);

  return pathPoints.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
};

const offsetRoutePoints = (points, offset) => {
  const side = points[0][0] < 960 ? 1 : -1;

  return points.map(([x, y], index) => {
    const previous = points[Math.max(0, index - 1)];
    const next = points[Math.min(points.length - 1, index + 1)];
    const verticalContext = Math.abs(next[1] - previous[1]) > Math.abs(next[0] - previous[0]);

    return verticalContext
      ? [x + offset * side, y]
      : [x, y + offset];
  });
};

const softenRightRoutePoints = (points, index) => {
  if (points[0][0] <= 960) {
    return points;
  }

  const driftYPattern = [-28, -16, -7, 9, 19, 31, -22, 14];
  const driftY = driftYPattern[index % driftYPattern.length];
  const driftX = ((index % 4) - 1.5) * 10;

  return points.map(([x, y], pointIndex) => [
    x + (pointIndex === 0 ? driftX : 0),
    y + driftY
  ]);
};

const CircuitModules = ({ toneOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <g className="circuit-modules">
      {circuitModules.map((module, index) => {
        const show = easeOut(valueAt(frame, fps, module.delay + toneOffset * 0.08, module.delay + 1.25 + toneOffset * 0.08));
        const pins = Array.from({ length: 8 }, (_, pinIndex) => pinIndex);
        const pulse = 0.5 + Math.sin(frame / 18 + index * 1.6) * 0.5;

        return (
          <g key={`${module.x}-${module.y}`} style={{ opacity: show * 0.75 }}>
            <rect className="circuit-chip-shell" x={module.x} y={module.y} width={module.width} height={module.height} rx="10" />
            <rect
              className="circuit-chip-core"
              x={module.x + 22}
              y={module.y + 22}
              width={module.width - 44}
              height={module.height - 44}
              rx="6"
              style={{ opacity: 0.18 + pulse * 0.12 }}
            />
            {pins.map((pin) => {
              const pinY = module.y + 24 + pin * ((module.height - 48) / 7);
              const left = module.side !== "right";
              const right = module.side !== "left";

              return (
                <React.Fragment key={pin}>
                  {left ? <rect className="circuit-chip-pin" x={module.x - 18} y={pinY - 3} width="18" height="6" /> : null}
                  {right ? <rect className="circuit-chip-pin" x={module.x + module.width} y={pinY - 3} width="18" height="6" /> : null}
                </React.Fragment>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

const MicroCircuitLayer = ({ toneOffset = 0, rightOnly = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const traces = rightOnly
    ? microTraces.filter(points => points[0][0] > 960)
    : microTraces;
  const vias = rightOnly
    ? viaPoints.filter(([x, y]) => x > 960)
    : viaPoints;

  return (
    <g className="micro-circuit-layer">
      {traces.map((points, index) => {
        const start = 0.35 + index * 0.28 + toneOffset * 0.1;
        const draw = easeOut(valueAt(frame, fps, start, start + 2.8));
        const signal = (frame / fps + index * 0.46) % 2.4;
        const signalProgress = interpolate(signal, [0, 2.4], [0, 1], clamp);

        return (
          <React.Fragment key={index}>
            <path
              d={routePath(points, 4)}
              pathLength="1"
              className="micro-trace"
              style={{ opacity: draw * 0.42, strokeDasharray: 1, strokeDashoffset: 1 - draw }}
            />
            <path
              d={routePath(points, 4)}
              pathLength="1"
              className="micro-signal"
              style={{
                opacity: draw * 0.85,
                strokeDasharray: "0.045 0.955",
                strokeDashoffset: 1 - signalProgress
              }}
            />
          </React.Fragment>
        );
      })}
      {vias.map(([x, y], index) => {
        const pulse = 0.55 + Math.sin(frame / 16 + index * 0.72) * 0.45;

        return (
          <g key={`${x}-${y}`} className="circuit-via" style={{ opacity: 0.18 + pulse * 0.34 }}>
            <circle cx={x} cy={y} r={15 + (index % 3) * 3} />
            <circle className="circuit-via-core" cx={x} cy={y} r={4.5 + pulse * 1.6} />
          </g>
        );
      })}
    </g>
  );
};

const folderCornerRoutes = [
  // Wave 1 — early, long straight runs
  {
    points: [[1950, 210], [1620, 210], [1560, 150], [1100, 150]],
    startDelay: 0.3,
    duration: 4.8,
    branches: [
      {
        points: [[1720, 210], [1680, 250], [1300, 250]],
        startDelay: 0.3 + 0.6,
        duration: 3.5
      }
    ]
  },
  {
    points: [[1950, 260], [1580, 260], [1500, 340], [1000, 340]],
    startDelay: 0.5,
    duration: 4.8,
    branches: []
  },
  {
    points: [[1950, 310], [1530, 310], [1450, 230], [950, 230]],
    startDelay: 0.7,
    duration: 4.8,
    branches: [
      {
        points: [[1530, 310], [1490, 350], [1150, 350]],
        startDelay: 0.7 + 0.9,
        duration: 3.0
      }
    ]
  },
  {
    points: [[1950, 360], [1480, 360], [1380, 460], [900, 460]],
    startDelay: 0.9,
    duration: 4.8,
    branches: []
  },
  // Wave 2 — appear later as the folder grows
  {
    points: [[1950, 410], [1430, 410], [1350, 330], [850, 330]],
    startDelay: 1.6,
    duration: 4.0,
    branches: [
      {
        points: [[1430, 410], [1390, 450], [1100, 450]],
        startDelay: 1.6 + 1.0,
        duration: 2.8
      }
    ]
  },
  {
    points: [[1950, 460], [1380, 460], [1260, 580], [800, 580]],
    startDelay: 2.0,
    duration: 4.0,
    branches: []
  },
  {
    points: [[1950, 510], [1340, 510], [1260, 430], [750, 430]],
    startDelay: 2.4,
    duration: 3.6,
    branches: [
      {
        points: [[1340, 510], [1300, 550], [1050, 550]],
        startDelay: 2.4 + 0.8,
        duration: 2.6
      }
    ]
  },
  // Wave 3 — latest, while background is transitioning
  {
    points: [[1950, 560], [1300, 560], [1160, 700], [700, 700]],
    startDelay: 3.0,
    duration: 3.2,
    branches: []
  },
  {
    points: [[1950, 610], [1260, 610], [1180, 530], [650, 530]],
    startDelay: 3.4,
    duration: 3.0,
    branches: [
      {
        points: [[1260, 610], [1220, 650], [1000, 650]],
        startDelay: 3.4 + 0.6,
        duration: 2.2
      }
    ]
  }
];

const FolderCornerCircuit = ({ style, exitProgress = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <svg className="folder-corner-circuit" style={style} viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
      {folderCornerRoutes.map((route, index) => {
        const mainDraw = easeOut(valueAt(frame, fps, route.startDelay, route.startDelay + route.duration)) * (1 - exitProgress);
        
        const traceItems = [
          { path: routePath(route.points, 0), draw: mainDraw, isBranch: false, endPoint: route.points[route.points.length - 1] },
          ...route.branches.map((branch) => {
            const branchDraw = easeOut(valueAt(frame, fps, branch.startDelay, branch.startDelay + branch.duration)) * (1 - exitProgress);
            return { path: routePath(branch.points, 0), draw: branchDraw, isBranch: true, endPoint: branch.points[branch.points.length - 1] };
          })
        ];

        return (
          <g key={index}>
            {traceItems.map(({ path, draw, endPoint }) => {
              const dotOpacity = easeOut(interpolate(draw, [0.88, 1], [0, 1], clamp));
              const [nodeX, nodeY] = endPoint;

              return (
                <React.Fragment key={path}>
                  <path
                    className="folder-corner-circuit-shadow"
                    d={path}
                    pathLength="1"
                    style={{ strokeDasharray: 1, strokeDashoffset: 1 - draw, opacity: draw * 0.42 }}
                  />
                  <path
                    className="folder-corner-circuit-line"
                    d={path}
                    pathLength="1"
                    style={{ strokeDasharray: 1, strokeDashoffset: 1 - draw, opacity: draw }}
                  />
                  <circle
                    className="circuit-end-dot right-side"
                    cx={nodeX}
                    cy={nodeY}
                    r={3.5 + (index % 2) * 0.9}
                    style={{
                      opacity: dotOpacity,
                      transform: `scale(${0.55 + dotOpacity * 0.45})`,
                      transformOrigin: `${nodeX}px ${nodeY}px`
                    }}
                  />
                </React.Fragment>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

const leftCornerRoutes = [
  {
    points: [[-30, 880], [220, 880], [290, 810], [580, 810]],
    startDelay: 1.4,
    duration: 3.5,
    branches: [
      {
        points: [[180, 880], [220, 920], [380, 920]],
        startDelay: 1.4 + 0.5,
        duration: 2.5
      }
    ]
  },
  {
    points: [[-30, 920], [180, 920], [250, 990], [520, 990]],
    startDelay: 1.7,
    duration: 3.5,
    branches: [
      {
        points: [[180, 920], [250, 850], [360, 850]],
        startDelay: 1.7 + 0.5,
        duration: 2.5
      }
    ]
  },
  {
    points: [[-30, 960], [140, 960], [210, 890], [460, 890]],
    startDelay: 2.0,
    duration: 3.5,
    branches: [
      {
        points: [[140, 960], [200, 1020], [320, 1020]],
        startDelay: 2.0 + 0.6,
        duration: 2.0
      }
    ]
  },
  {
    points: [[-30, 1000], [110, 1000], [170, 1060], [400, 1060]],
    startDelay: 2.3,
    duration: 3.0,
    branches: []
  }
];

const FolderLeftCircuit = ({ style, exitProgress = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <svg className="folder-left-circuit" style={style} viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
      {leftCornerRoutes.map((route, index) => {
        const mainDraw = easeOut(valueAt(frame, fps, route.startDelay, route.startDelay + route.duration)) * (1 - exitProgress);
        
        const traceItems = [
          { path: routePath(route.points, 0), draw: mainDraw, isBranch: false, endPoint: route.points[route.points.length - 1] },
          ...route.branches.map((branch) => {
            const branchDraw = easeOut(valueAt(frame, fps, branch.startDelay, branch.startDelay + branch.duration)) * (1 - exitProgress);
            return { path: routePath(branch.points, 0), draw: branchDraw, isBranch: true, endPoint: branch.points[branch.points.length - 1] };
          })
        ];

        return (
          <g key={index}>
            {traceItems.map(({ path, draw, endPoint }) => {
              const dotOpacity = easeOut(interpolate(draw, [0.88, 1], [0, 1], clamp));
              const [nodeX, nodeY] = endPoint;

              return (
                <React.Fragment key={path}>
                  <path
                    className="folder-corner-circuit-shadow left-side"
                    d={path}
                    pathLength="1"
                    style={{ strokeDasharray: 1, strokeDashoffset: 1 - draw, opacity: draw * 0.28 }}
                  />
                  <path
                    className="folder-corner-circuit-line left-side"
                    d={path}
                    pathLength="1"
                    style={{ strokeDasharray: 1, strokeDashoffset: 1 - draw, opacity: draw * 0.65 }}
                  />
                  <circle
                    className="circuit-end-dot left-side"
                    cx={nodeX}
                    cy={nodeY}
                    r={2.2 + (index % 2) * 0.6}
                    style={{
                      opacity: dotOpacity * 0.65,
                      transform: `scale(${0.55 + dotOpacity * 0.45})`,
                      transformOrigin: `${nodeX}px ${nodeY}px`
                    }}
                  />
                </React.Fragment>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

const openingAmbientRoutes = [
  // Left side — upper zone only (y < 680), slow growth, zigzag alternating up/down
  { points: [[-30, 40], [80, 40], [120, 90], [240, 90], [280, 40], [380, 40]], delay: 0.2, dur: 5.0,
    branches: [{ points: [[120, 90], [170, 140], [300, 140]], delay: 0.8, dur: 3.5 }, { points: [[240, 90], [290, 40], [360, -10]], delay: 1.2, dur: 3.0 }] },
  { points: [[-30, 110], [60, 110], [100, 160], [200, 160], [240, 110], [340, 110]], delay: 0.5, dur: 4.8,
    branches: [{ points: [[100, 160], [140, 210], [260, 210]], delay: 1.1, dur: 3.2 }] },
  { points: [[-30, 180], [70, 180], [110, 130], [210, 130], [250, 180], [360, 180]], delay: 0.8, dur: 4.5,
    branches: [{ points: [[70, 180], [110, 230], [230, 230]], delay: 1.4, dur: 3.0 }, { points: [[210, 130], [260, 80], [350, 80]], delay: 1.6, dur: 2.8 }] },
  { points: [[-30, 250], [80, 250], [130, 300], [250, 300]], delay: 1.1, dur: 4.2,
    branches: [{ points: [[80, 250], [120, 200], [240, 200]], delay: 1.7, dur: 2.8 }] },
  { points: [[-30, 320], [60, 320], [100, 270], [190, 270], [230, 320], [330, 320]], delay: 1.4, dur: 4.0,
    branches: [{ points: [[60, 320], [100, 370], [220, 370]], delay: 2.0, dur: 2.6 }, { points: [[190, 270], [240, 220], [320, 220]], delay: 2.2, dur: 2.4 }] },
  { points: [[-30, 390], [70, 390], [110, 440], [230, 440]], delay: 1.7, dur: 3.8,
    branches: [{ points: [[70, 390], [110, 340], [210, 340]], delay: 2.3, dur: 2.4 }] },
  { points: [[-30, 460], [60, 460], [100, 410], [200, 410], [240, 460], [320, 460]], delay: 2.0, dur: 3.6,
    branches: [{ points: [[60, 460], [100, 510], [210, 510]], delay: 2.5, dur: 2.2 }, { points: [[200, 410], [240, 360], [310, 360]], delay: 2.7, dur: 2.0 }] },
  { points: [[-30, 530], [80, 530], [120, 580], [240, 580]], delay: 2.3, dur: 3.4,
    branches: [{ points: [[80, 530], [120, 480], [220, 480]], delay: 2.8, dur: 2.0 }] },
  { points: [[-30, 600], [60, 600], [100, 550], [190, 550]], delay: 2.6, dur: 3.2,
    branches: [{ points: [[60, 600], [100, 650], [200, 650]], delay: 3.0, dur: 1.8 }] },

  // Right side — upper zone only (y < 680), slow growth, zigzag alternating up/down
  { points: [[1950, 40], [1840, 40], [1800, 90], [1680, 90], [1640, 40], [1540, 40]], delay: 0.3, dur: 5.0,
    branches: [{ points: [[1800, 90], [1750, 140], [1620, 140]], delay: 0.9, dur: 3.5 }, { points: [[1680, 90], [1630, 40], [1560, -10]], delay: 1.3, dur: 3.0 }] },
  { points: [[1950, 110], [1860, 110], [1820, 160], [1720, 160], [1680, 110], [1580, 110]], delay: 0.6, dur: 4.8,
    branches: [{ points: [[1820, 160], [1780, 210], [1660, 210]], delay: 1.2, dur: 3.2 }] },
  { points: [[1950, 180], [1850, 180], [1810, 130], [1710, 130], [1670, 180], [1560, 180]], delay: 0.9, dur: 4.5,
    branches: [{ points: [[1850, 180], [1810, 230], [1690, 230]], delay: 1.5, dur: 3.0 }, { points: [[1710, 130], [1660, 80], [1570, 80]], delay: 1.7, dur: 2.8 }] },
  { points: [[1950, 250], [1840, 250], [1790, 300], [1670, 300]], delay: 1.2, dur: 4.2,
    branches: [{ points: [[1840, 250], [1800, 200], [1680, 200]], delay: 1.8, dur: 2.8 }] },
  { points: [[1950, 320], [1860, 320], [1820, 270], [1730, 270], [1690, 320], [1590, 320]], delay: 1.5, dur: 4.0,
    branches: [{ points: [[1860, 320], [1820, 370], [1700, 370]], delay: 2.1, dur: 2.6 }, { points: [[1730, 270], [1680, 220], [1600, 220]], delay: 2.3, dur: 2.4 }] },
  { points: [[1950, 390], [1850, 390], [1810, 440], [1690, 440]], delay: 1.8, dur: 3.8,
    branches: [{ points: [[1850, 390], [1810, 340], [1710, 340]], delay: 2.4, dur: 2.4 }] },
  { points: [[1950, 460], [1860, 460], [1820, 410], [1720, 410], [1680, 460], [1600, 460]], delay: 2.1, dur: 3.6,
    branches: [{ points: [[1860, 460], [1820, 510], [1710, 510]], delay: 2.6, dur: 2.2 }, { points: [[1720, 410], [1680, 360], [1610, 360]], delay: 2.8, dur: 2.0 }] },
  { points: [[1950, 530], [1840, 530], [1800, 580], [1680, 580]], delay: 2.4, dur: 3.4,
    branches: [{ points: [[1840, 530], [1800, 480], [1700, 480]], delay: 2.9, dur: 2.0 }] },
  { points: [[1950, 600], [1860, 600], [1820, 550], [1730, 550]], delay: 2.7, dur: 3.2,
    branches: [{ points: [[1860, 600], [1820, 650], [1720, 650]], delay: 3.1, dur: 1.8 }] },
];

const openingAmbientVias = [
  [50, 60], [180, 120], [320, 80], [130, 200], [260, 260], [70, 340], [210, 400], [90, 480], [240, 550],
  [1870, 60], [1740, 120], [1600, 80], [1790, 200], [1660, 260], [1850, 340], [1710, 400], [1830, 480], [1680, 550],
];

const OpeningCircuitOverlay = ({ exitProgress = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <svg className="opening-ambient-circuit" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
      {openingAmbientRoutes.map((route, index) => {
        const draw = easeOut(valueAt(frame, fps, route.delay, route.delay + route.dur)) * (1 - exitProgress);
        const mainPath = routePath(route.points, 14);
        const isRight = route.points[0][0] > 960;
        const shadowColor = isRight ? "rgba(142, 44, 242, 0.14)" : "rgba(7, 24, 34, 0.09)";
        const lineColor = isRight ? "rgba(142, 44, 242, 0.42)" : "rgba(7, 24, 34, 0.22)";

        const branchElements = (route.branches || []).map((branch, bi) => {
          const bDraw = easeOut(valueAt(frame, fps, branch.delay, branch.delay + branch.dur)) * (1 - exitProgress);
          const bPath = routePath(branch.points, 10);
          const bEnd = branch.points[branch.points.length - 1];
          const dotShow = easeOut(interpolate(bDraw, [0.85, 1], [0, 1], clamp));
          return (
            <React.Fragment key={`b${index}-${bi}`}>
              <path d={bPath} pathLength="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
                stroke={shadowColor} strokeWidth="2.2"
                style={{ strokeDasharray: 1, strokeDashoffset: 1 - bDraw, opacity: bDraw * 0.45 }} />
              <path d={bPath} pathLength="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
                stroke={lineColor} strokeWidth="0.9"
                style={{ strokeDasharray: 1, strokeDashoffset: 1 - bDraw, opacity: bDraw * 0.9 }} />
              <circle cx={bEnd[0]} cy={bEnd[1]} r={2.5 + (bi % 2) * 0.8}
                fill={isRight ? "rgba(142, 44, 242, 0.5)" : "rgba(7, 24, 34, 0.3)"}
                style={{ opacity: dotShow, transform: `scale(${0.5 + dotShow * 0.5})`, transformOrigin: `${bEnd[0]}px ${bEnd[1]}px` }} />
            </React.Fragment>
          );
        });

        const mainEnd = route.points[route.points.length - 1];
        const mainDot = easeOut(interpolate(draw, [0.85, 1], [0, 1], clamp));

        return (
          <g key={index}>
            <path d={mainPath} pathLength="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
              stroke={shadowColor} strokeWidth="2.6"
              style={{ strokeDasharray: 1, strokeDashoffset: 1 - draw, opacity: draw * 0.5 }} />
            <path d={mainPath} pathLength="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
              stroke={lineColor} strokeWidth="1.0"
              style={{ strokeDasharray: 1, strokeDashoffset: 1 - draw, opacity: draw }} />
            <circle cx={mainEnd[0]} cy={mainEnd[1]} r={3 + (index % 3) * 0.6}
              fill={isRight ? "rgba(142, 44, 242, 0.55)" : "rgba(7, 24, 34, 0.35)"}
              style={{ opacity: mainDot, transform: `scale(${0.5 + mainDot * 0.5})`, transformOrigin: `${mainEnd[0]}px ${mainEnd[1]}px` }} />
            {branchElements}
          </g>
        );
      })}
      {openingAmbientVias.map(([x, y], index) => {
        const pulse = 0.4 + Math.sin(frame / 16 + index * 0.7) * 0.4;
        const show = easeOut(valueAt(frame, fps, 0.3 + index * 0.1, 1.4 + index * 0.1)) * (1 - exitProgress);
        return (
          <g key={`v${x}-${y}`} style={{ opacity: show * 0.32 }}>
            <circle cx={x} cy={y} r={8 + (index % 3) * 2} fill="none" stroke={x > 960 ? "rgba(142, 44, 242, 0.25)" : "rgba(7, 24, 34, 0.15)"} strokeWidth="1.6" />
            <circle cx={x} cy={y} r={2.5 + pulse * 1.2} fill={x > 960 ? "rgba(142, 44, 242, 0.35)" : "rgba(7, 24, 34, 0.22)"} />
          </g>
        );
      })}
    </svg>
  );
};

const CircuitField = ({ tone = "cyan", dense = false, branches = true, angledCorners = true, readable = false, retractAt, noChips = false, rightOnly = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const retractMultiplier = retractAt 
    ? interpolate(frame, [seconds(retractAt, fps), seconds(retractAt + 1.5, fps)], [1, 0], clamp)
    : 1;

  let routes = readable ? readableCircuitRoutes : dense ? sideCircuitRoutes : sideCircuitRoutes.slice(0, 8);
  if (rightOnly) {
    routes = routes.filter(route => route.points[0][0] > 960);
  }
  const toneOffset = { cyan: 0, dark: 2, purple: 4, white: 1 }[tone] || 0;
  const startPattern = [
    0.1, 0.34, 0.62, 0.96, 1.3,
    1.7, 0.44, 1.12, 1.86, 2.24,
    0.22, 1.48, 0.72, 2.66, 0.52,
    1.98, 0.18, 1.36, 0.88, 2.42
  ];

  return (
    <AbsoluteFill className={`circuit-field ${tone} ${dense ? "dense" : ""} ${readable ? "readable" : ""}`}>
      <svg className="circuit-svg" viewBox="0 0 1920 1080" preserveAspectRatio="none">
        {!noChips && <CircuitModules toneOffset={toneOffset} />}
        <MicroCircuitLayer toneOffset={toneOffset} rightOnly={rightOnly} />
        <g>
        {routes.map((route, index) => {
          const routePoints = softenRightRoutePoints(route.points, index);
          const isBranching = (route.nodeIndexes || []).length > 1;
          const branchPatterns = [
            [
              { offset: -22, anchorX: 118, diagonalX: 70, diagonalY: -54, straightX: 18 },
              { offset: 28, anchorX: 184, diagonalX: 38, diagonalY: 72, straightX: 52 }
            ],
            [
              { offset: 24, anchorX: 96, diagonalX: 48, diagonalY: 62, straightX: 46 },
              { offset: -18, anchorX: 178, diagonalX: 82, diagonalY: -34, straightX: 16 }
            ],
            [
              { offset: -30, anchorX: 148, diagonalX: 42, diagonalY: -70, straightX: 54 },
              { offset: 18, anchorX: 86, diagonalX: 94, diagonalY: 36, straightX: 22 }
            ],
            [
              { offset: 28, anchorX: 132, diagonalX: 86, diagonalY: 38, straightX: 18 },
              { offset: -24, anchorX: 214, diagonalX: 46, diagonalY: -64, straightX: 48 }
            ],
            [
              { offset: -24, anchorX: 82, diagonalX: 78, diagonalY: -46, straightX: 20 },
              { offset: 30, anchorX: 170, diagonalX: 38, diagonalY: 72, straightX: 50 }
            ],
            [
              { offset: 20, anchorX: 158, diagonalX: 56, diagonalY: 58, straightX: 42 },
              { offset: -28, anchorX: 104, diagonalX: 88, diagonalY: -42, straightX: 20 }
            ]
          ];
          const selectedBranches = branches ? branchPatterns[(index + toneOffset) % branchPatterns.length] : [];
          const branchCount = selectedBranches.length > 1 && (dense || index % 2 === 0) ? 2 : 1;
          const branchConfigs = selectedBranches.slice(0, branchCount);
          const branchSegments = branchConfigs.map(({ offset, anchorX, diagonalX, diagonalY, straightX }, branchIndex) => {
                const branchDirection = branchIndex === 0 ? -1 : 1;
                const horizontalSegments = routePoints
                  .map((point, pointIndex) => ({ point, next: routePoints[pointIndex + 1] }))
                  .filter(({ point, next }) => next && point[1] === next[1] && Math.abs(next[0] - point[0]) > 82);
                const segment = horizontalSegments[Math.min(branchIndex, horizontalSegments.length - 1)];
                const basePoint = segment ? segment.point : routePoints[1];
                const nextPoint = segment ? segment.next : routePoints[2];
                const fallbackDirection = routePoints[0][0] < 960 ? 1 : -1;
                const segmentDirection = Math.sign(nextPoint[0] - basePoint[0]) || fallbackDirection;
                const usableLength = Math.abs(nextPoint[0] - basePoint[0]);
                const anchor = Math.min(anchorX, Math.max(34, usableLength * (branchIndex === 0 ? 0.38 : 0.62)));
                const branchStart = [
                  basePoint[0] + segmentDirection * anchor,
                  basePoint[1]
                ];
                const diagonalPoint = [
                  branchStart[0] + segmentDirection * diagonalX,
                  branchStart[1] + Math.abs(diagonalY) * branchDirection
                ];
                const endPoint = [
                  diagonalPoint[0] + segmentDirection * straightX,
                  diagonalPoint[1] + Math.abs(offset) * 0.25 * branchDirection
                ];

                return { points: [branchStart, diagonalPoint, endPoint] };
              });
          const routeStart = startPattern[index % startPattern.length] + toneOffset * 0.08;
          const routeEnd = routeStart + 8.8 + (index % 4) * 0.55;
          const mainDraw = easeOut(valueAt(frame, fps, routeStart, routeEnd)) * retractMultiplier;
          const branchDraws = branchSegments.map((_, branchIndex) => {
            const branchStart = routeStart + 1.2 + ((index * 0.37 + branchIndex * 1.18) % 2.6);
            const branchEnd = branchStart + 5.2 + ((index + branchIndex) % 3) * 0.7;

            return easeOut(valueAt(frame, fps, branchStart, branchEnd)) * retractMultiplier;
          });
          const cornerCut = angledCorners ? 30 : 0;
          const branchPaths = branchSegments.map((branch) => routePath(branch.points, cornerCut));
          const laneOffsets = dense ? [-2.4, 2.4] : [index % 2 === 0 ? -2.4 : 2.4];
          const laneTraces = laneOffsets.map((laneOffset, laneIndex) => ({
            path: routePath(offsetRoutePoints(routePoints, laneOffset), cornerCut),
            draw: easeOut(valueAt(frame, fps, routeStart + 0.45 + laneIndex * 0.52 + (index % 3) * 0.22, routeEnd + 0.85 + laneIndex * 0.42)) * retractMultiplier,
            laneIndex
          }));
          const traceItems = [
            { path: routePath(routePoints, cornerCut), draw: mainDraw },
            ...laneTraces,
            ...branchPaths.map((branchPath, branchIndex) => ({ path: branchPath, draw: branchDraws[branchIndex] }))
          ];
          const path = traceItems.map((trace) => trace.path).join(" ");
          const nodes = isBranching
            ? [
                { point: routePoints[routePoints.length - 1], draw: mainDraw },
                ...branchSegments.map((branch, branchIndex) => ({
                  point: branch.points[branch.points.length - 1],
                  draw: branchDraws[branchIndex]
                }))
              ]
            : [{ point: routePoints[routePoints.length - 1], draw: mainDraw }];
          const strokeWidth = 1.15 + (index % 3) * 0.18;

          const isRightSideRoute = route.points[0][0] > 960;
          const rightSideOpacity = isRightSideRoute ? 0.78 : 1;

          return (
            <g key={path}>
              {traceItems.map(({ path: tracePath, draw }) => {
                const opacity = interpolate(draw, [0, 0.08, 1], [0, 1, 1], clamp);
                const traceClassName = isRightSideRoute ? "circuit-trace right-side" : "circuit-trace";
                const shadowClassName = isRightSideRoute ? "circuit-trace-shadow right-side" : "circuit-trace-shadow";

                return (
                <React.Fragment key={tracePath}>
                  <path
                    d={tracePath}
                    pathLength="1"
                    className={shadowClassName}
                    style={{ opacity: opacity * 0.46 * rightSideOpacity, strokeDasharray: 1, strokeDashoffset: 1 - draw, strokeWidth: strokeWidth + 0.75 }}
                  />
                  <path
                    d={tracePath}
                    pathLength="1"
                    className={traceClassName}
                    style={{ opacity: opacity * rightSideOpacity, strokeDasharray: 1, strokeDashoffset: 1 - draw, strokeWidth }}
                  />
                </React.Fragment>
                );
              })}
              {nodes.map(({ point: [nodeX, nodeY], draw }, nodeIndex) => {
                const dot = easeOut(interpolate(draw, [0.88, 1], [0, 1], clamp));

                return (
                  <circle
                    key={`${nodeX}-${nodeY}`}
                    className={isRightSideRoute ? "circuit-end-dot right-side" : "circuit-end-dot"}
                    cx={nodeX}
                    cy={nodeY}
                    r={3.5 + ((index + nodeIndex) % 2) * 0.9}
                    style={{ opacity: dot, transform: `scale(${0.55 + dot * 0.45})`, transformOrigin: `${nodeX}px ${nodeY}px` }}
                  />
                );
              })}
            </g>
          );
        })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const FrameLabel = ({ children, dark = false, style }) => <div className={dark ? "frame-label dark" : "frame-label"} style={style}>{children}</div>;

const FolderTab = ({ label, active = false }) => (
  <div className={active ? "folder-tab active" : "folder-tab"}>
    <span>{label}</span>
  </div>
);

const CareerFolder = ({ item, index = 0, active = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = easeOut(valueAt(frame, fps, 0.05 + index * 0.08, 0.9 + index * 0.08));
  const scan = interpolate(frame % seconds(3, fps), [0, seconds(3, fps)], [-20, 120], clamp);
  const tilt = [1.5, -1.8, 2.2, -1.2, 1.8, -2.1][index % 6];

  return (
    <div
      className={`career-folder ${item.accent} ${active ? "active" : ""}`}
      style={{
        opacity: enter,
        transform: `translateY(${(1 - enter) * 42}px) rotate(${active ? 0 : tilt}deg)`
      }}
    >
      <div className="folder-head">
        <span>{item.code}</span>
        <strong>{item.category}</strong>
      </div>
      <div className="folder-media">
        <Img
          src={item.image.startsWith("http") ? item.image : staticFile(item.image)}
          style={{
            scale: 1.164
          }} />
      </div>
      <div className="folder-copy">
        <h3>{item.title}</h3>
        <p>{item.shortLine}</p>
        <small>Cocreada con {item.partner}</small>
      </div>
    </div>
  );
};

const OpeningScene = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const circuitExitProgress = easeInOut(valueAt(frame, fps, 6.02, 6.48));
  const logoExitProgress = easeInOut(valueAt(frame, fps, 6.5, 6.88));
  const folderExitProgress = easeInOut(valueAt(frame, fps, 7.12, 7.64));
  const folderExitX = -folderExitProgress * (vertical ? 1180 : 1680);
  const folderExitBlur = Math.sin(folderExitProgress * Math.PI) * 3.2;
  const folderExitOpacity = 1 - easeOut(valueAt(frame, fps, 7.52, 7.78));
  const folderJoin = easeOut(valueAt(frame, fps, 0.05, 0.62));
  const folderLine = easeOut(valueAt(frame, fps, 1.15, 2.15));
  const folderSideOffset = (1 - folderJoin) * 760;
  const copyShow = easeOut(valueAt(frame, fps, 0.22, 0.9));
  const blinkOffStart = seconds(1.0, fps);
  const blinkOffEnd = seconds(1.22, fps);
  const headlineBlink = frame >= blinkOffStart && frame <= blinkOffEnd ? 0 : 1;
  const copyBlur = interpolate(copyShow, [0, 1], [18, 0], clamp);

  // Folder grows from second ~2.5 onward until ~4.5
  const folderGrow = easeOut(valueAt(frame, fps, 2.5, 4.5));
  const folderScale = 1 + folderGrow * 0.35;
  const textFolderDark = easeOut(valueAt(frame, fps, 2.72, 2.94));
  const textFolderOutlineOpacity = easeOut(valueAt(frame, fps, 2.02, 3.45)) * (1 - textFolderDark);
  const outlineDraw = (start, end) => easeOut(valueAt(frame, fps, start, end));
  const logoFolderRaw = valueAt(frame, fps, 3.0, 4.2);
  const mainFolderCutProgress = easeOut(logoFolderRaw);
  const mainFolderRightCut = mainFolderCutProgress * (vertical ? 210 : 400);
  const mainFolderRightX = 1490 - mainFolderRightCut * (1500 / 1540);
  const mainFolderRightRadius = 16 + mainFolderCutProgress * 10;
  const mainFolderLeftRadius = 14;
  const mainFolderPath = `M10 92 V${10 + mainFolderLeftRadius} Q10 10 ${10 + mainFolderLeftRadius} 10 H610 L675 92 H${mainFolderRightX - mainFolderRightRadius} Q${mainFolderRightX} 92 ${mainFolderRightX} ${92 + mainFolderRightRadius} V${680 - mainFolderRightRadius} Q${mainFolderRightX} 680 ${mainFolderRightX - mainFolderRightRadius} 680 H${10 + mainFolderLeftRadius} Q10 680 10 ${680 - mainFolderLeftRadius} V92 Z`;
  const textFolderSegments = [
    { d: `M10 92 V${10 + mainFolderLeftRadius} Q10 10 ${10 + mainFolderLeftRadius} 10 H610`, draw: outlineDraw(2.02, 3.0) },
    { d: "M610 10 L675 92", draw: outlineDraw(2.2, 3.08) },
    { d: "M675 92 H930", draw: outlineDraw(2.18, 3.18) },
    { d: `M1115 92 H${mainFolderRightX - mainFolderRightRadius} Q${mainFolderRightX} 92 ${mainFolderRightX} ${92 + mainFolderRightRadius}`, draw: outlineDraw(2.3, 3.45) },
    { d: `M${mainFolderRightX} ${92 + mainFolderRightRadius} V246`, draw: outlineDraw(2.3, 3.25) },
    { d: `M${mainFolderRightX} 420 V${680 - mainFolderRightRadius} Q${mainFolderRightX} 680 ${mainFolderRightX - mainFolderRightRadius} 680`, draw: outlineDraw(2.46, 3.45) },
    { d: `M${mainFolderRightX - mainFolderRightRadius} 680 H1060`, draw: outlineDraw(2.42, 3.45) },
    { d: `M840 680 H${10 + mainFolderLeftRadius} Q10 680 10 ${680 - mainFolderLeftRadius}`, draw: outlineDraw(2.3, 3.35) },
    { d: `M10 ${680 - mainFolderLeftRadius} V566`, draw: outlineDraw(2.26, 3.08) },
    { d: "M10 390 V92", draw: outlineDraw(2.12, 3.18) }
  ];
  // Background transition: white → cyan, starts at ~2.8s ends at ~3.4s (snappy 0.6s)
  const bgTransition = easeOut(valueAt(frame, fps, 2.82, 3.08));
  const bgR = Math.round(255 - bgTransition * (255 - 46));
  const bgG = Math.round(255 - bgTransition * (255 - 231));
  const bgB = Math.round(255 - bgTransition * (255 - 215));

  // Dissolve folder shapes by fading and blurring during the transition to avoid ghostly lines
  const folderOpacity = (1 - bgTransition) * folderExitOpacity;
  const folderEdgeBlur = bgTransition * (1 - bgTransition) * 3.6 + folderExitBlur;

  // Text snaps into place quickly before the background transition starts at 2.8s.
  const textMove = easeInOut(valueAt(frame, fps, 1.8, 2.22));
  const headlineInitialOpacity = 1 - textMove;
  const headlineFinalOpacity = textMove;
  const textScale = 1 - textMove * 0.32;
  const textX = -textMove * (vertical ? 42 : 36);
  const textOnlyX = -textMove * 20;
  const kickerInitialOpacity = 1 - textMove;
  const kickerFinalOpacity = textMove;
  const headlineDelX = interpolate(textMove, [0, 1], [vertical ? 560 : 1020, 0], clamp);
  const headlineDelY = interpolate(textMove, [0, 1], [0, vertical ? 96 : 146], clamp);
  const headlineFuturoX = interpolate(textMove, [0, 1], [vertical ? 188 : 350, 0], clamp);
  const headlineFuturoY = interpolate(textMove, [0, 1], [vertical ? 96 : 146, vertical ? 192 : 292], clamp);
  const speedTrail = Math.sin(textMove * Math.PI);
  const motionBlur = speedTrail * (vertical ? 2 : 2.6);
  const trailDistance = speedTrail * (vertical ? 12 : 18);
  const titleFilter = [
    `blur(${copyBlur + motionBlur + folderExitBlur}px)`,
    speedTrail > 0.02
      ? `drop-shadow(${trailDistance}px 0 ${interpolateColors(
          speedTrail,
          [0, 1],
          ["rgba(7, 24, 34, 0)", "rgba(7, 24, 34, 0.2)"]
        )})`
      : null,
    speedTrail > 0.08 ? `drop-shadow(${trailDistance * 1.7}px 0 rgba(7, 24, 34, 0.08))` : null
  ]
    .filter(Boolean)
    .join(" ");

  // Morph typography outlines to white as the dark folder takes priority over the circuits.
  const baseTextStrokeColor = interpolateColors(
    textMove,
    [0, 1],
    ["rgba(142, 44, 242, 1)", "rgba(7, 24, 34, 1)"]
  );
  const textFillColor = `rgba(255, 255, 255, ${textFolderDark})`;
  const textStrokeColor = interpolateColors(
    textFolderDark,
    [0, 1],
    [baseTextStrokeColor, "rgba(255, 255, 255, 1)"]
  );
  const kickerFinalColor = interpolateColors(
    textFolderDark,
    [0, 1],
    ["rgba(7, 24, 34, 1)", "rgba(255, 255, 255, 1)"]
  );
  const textStrokeWidth = interpolate(textMove, [0, 1], [3.5, 2.8], clamp);
  const logoFolderGrow = easeInOut(logoFolderRaw);
  const logoFolderOpacity = easeOut(valueAt(frame, fps, 3.0, 3.32)) * folderExitOpacity;
  const logoFolderScale = interpolate(logoFolderGrow, [0, 1], [0.04, vertical ? 0.84 : 1], clamp);
  const teclabLogoEmphasis = easeInOut(valueAt(frame, fps, 4.55, 5.05));
  const teclabLogoFade = easeInOut(valueAt(frame, fps, 5.08, 5.55));
  const sigloLogoShow = easeOut(valueAt(frame, fps, 5.42, 5.95));
  const teclabLogoScale = 1 + teclabLogoEmphasis * 0.22;
  const sigloLogoScale = interpolate(sigloLogoShow, [0, 1], [1.08, 1.78], clamp);
  const logoFolderBorderDraw = (start, end) => easeOut(valueAt(frame, fps, start, end));
  const logoFolderPath = "M0 332 V0 H146 Q153 0 157 6 L184 50 H400 Q410 50 410 60 V332 Q410 342 400 342 H10 Q0 342 0 332 Z";
  const logoFolderBorderSegments = [
    { d: "M0 332 Q0 342 10 342 H400 Q410 342 410 332", draw: logoFolderBorderDraw(4.0, 5.18) },
    { d: "M0 332 V0 H146 Q153 0 157 6", draw: logoFolderBorderDraw(4.12, 5.34) },
    { d: "M410 332 V60 Q410 50 400 50 H184", draw: logoFolderBorderDraw(4.22, 5.48) },
    { d: "M157 6 L184 50", draw: logoFolderBorderDraw(4.36, 5.58) }
  ];

  return (
    <AbsoluteFill className="scene opening" style={{ background: `rgb(${bgR}, ${bgG}, ${bgB})` }}>
      <OpeningCircuitOverlay exitProgress={circuitExitProgress} />
      <VillaLuganoHeader vertical={vertical} exitProgress={logoExitProgress} />
      <div
        className="opening-copy opening-folder-copy"
        style={{ transform: "translate(-50%, 0)" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${folderExitX}px) scale(${folderScale})`,
            transformOrigin: "center center",
            opacity: folderOpacity,
            "--folder-edge-blur": `${folderEdgeBlur}px`
          }}
        >
          <svg
            className="opening-folder-shape opening-folder-left"
            viewBox="0 0 1180 520"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ transform: `translateX(${-folderSideOffset}px)` }}
          >
            <path
              className="opening-folder-body"
              d="M3 52 V3 H520 L570 52 H1177 V517 H3 Z"
              style={{ "--folder-line-opacity": folderLine }}
            />
          </svg>
          <svg
            className="opening-folder-shape opening-folder-right"
            viewBox="0 0 1180 520"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ transform: `translateX(${folderSideOffset}px)` }}
          >
            <path
              className="opening-folder-body"
              d="M3 52 V3 H520 L570 52 H1177 V517 H3 Z"
              style={{ "--folder-line-opacity": folderLine }}
            />
          </svg>
        </div>
        <FolderCornerCircuit style={{ transform: `translateX(${folderSideOffset}px)` }} exitProgress={circuitExitProgress} />
        <FolderLeftCircuit style={{ transform: `translateX(${-folderSideOffset}px)` }} exitProgress={circuitExitProgress} />
        <div
          className="opening-folder-title"
          style={{
            opacity: copyShow * folderExitOpacity,
            filter: titleFilter,
            transform: `translate(${textX + folderExitX}px, 0) scale(${textScale})`,
            transformOrigin: "center center",
            justifyItems: "center",
            textAlign: "center",
            "--kicker-final-opacity": kickerFinalOpacity,
            "--kicker-initial-opacity": kickerInitialOpacity,
            "--kicker-final-color": kickerFinalColor,
            "--opening-title-text-x": `${textOnlyX}px`
          }}
        >
          <span className="opening-folder-kicker">ESTUDIÁ LAS</span>
          <svg
            className="opening-text-folder-outline"
            viewBox="0 0 1500 690"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ clipPath: `inset(-80px ${mainFolderRightCut}px -80px -80px)` }}
          >
            <path
              className="opening-text-folder-fill"
              d={mainFolderPath}
              style={{ opacity: textFolderDark }}
            />
            {textFolderSegments.map((segment) => (
              <path
                key={segment.d}
                className={segment.bridge ? "outline-circuit-port" : undefined}
                d={segment.d}
                pathLength="1"
                style={{
                  opacity: textFolderOutlineOpacity,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - segment.draw
                }}
              />
            ))}
          </svg>
          <span className="opening-folder-kicker-front" style={{ opacity: textFolderDark }}>
            ESTUDIÁ LAS
          </span>
          <h1
            className="opening-headline"
            style={{
              opacity: headlineBlink,
              color: textFillColor,
              WebkitTextStroke: `${textStrokeWidth}px ${textStrokeColor}`
            }}
          >
            {(() => {
              const staggerBase = valueAt(frame, fps, 0.22, 0.9);
              const carrerasScale = interpolate(staggerBase, [0, 0.5, 0.75, 1], [0.92, 1.05, 0.99, 1], clamp);
              const delScale = interpolate(staggerBase, [0.1, 0.6, 0.82, 1], [0.92, 1.04, 0.99, 1], clamp);
              const futuroScale = interpolate(staggerBase, [0.2, 0.7, 0.9, 1], [0.92, 1.05, 0.99, 1], clamp);
              return (
                <>
                  <span className="headline-word headline-word-carreras" style={{ transform: `translate(0, 0) scale(${carrerasScale})`, transformOrigin: 'left top' }}>CARRERAS</span>
                  <span
                    className="headline-word headline-word-del"
                    style={{ transform: `translate(${headlineDelX}px, ${headlineDelY}px) scale(${delScale})`, transformOrigin: 'left top' }}
                  >
                    DEL
                  </span>
                  <span
                    className="headline-word headline-word-futuro"
                    style={{ transform: `translate(${headlineFuturoX}px, ${headlineFuturoY}px) scale(${futuroScale})`, transformOrigin: 'left top' }}
                  >
                    FUTURO
                  </span>
                </>
              );
            })()}
          </h1>
        </div>
        <div
          className="opening-logo-folder"
          style={{
            opacity: logoFolderOpacity,
            filter: `blur(${folderExitBlur}px)`,
            transform: `translateX(${folderExitX}px) scale(${logoFolderScale})`
          }}
        >
          <svg className="opening-logo-folder-fill" viewBox="0 0 410 342" preserveAspectRatio="none" aria-hidden="true">
            <path d={logoFolderPath} />
          </svg>
          <svg className="opening-logo-folder-border" viewBox="0 0 410 342" preserveAspectRatio="none" aria-hidden="true">
            {logoFolderBorderSegments.map((segment) => (
              <path
                key={segment.d}
                d={segment.d}
                pathLength="1"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - segment.draw,
                  opacity: segment.draw
                }}
              />
            ))}
          </svg>
          <Img
            className="opening-logo-img opening-logo-img-teclab"
            src={staticFile("images/teclab-logo-white.png")}
            style={{
              opacity: 1 - teclabLogoFade,
              filter: `blur(${teclabLogoFade * 12}px)`,
              transform: `translateY(-18px) scale(${teclabLogoScale})`
            }}
          />
          <Img
            className="opening-logo-img opening-logo-img-siglo"
            src={staticFile("images/logo-siglo21.png")}
            style={{
              opacity: sigloLogoShow,
              filter: `brightness(0) invert(1) blur(${(1 - sigloLogoShow) * 10}px)`,
              transform: `translateY(-15px) scale(${sigloLogoScale})`
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FeaturedScene = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hero = careerReel[0];
  const enter = easeOut(valueAt(frame, fps, 0.15, 0.9));
  const label = easeOut(valueAt(frame, fps, 1.15, 1.85));

  return (
    <AbsoluteFill className="scene featured">
      <div className="featured-grid">
        <div className="featured-copy" style={{ opacity: enter, transform: `translateX(${(1 - enter) * -80}px)` }}>
          <FrameLabel>Ruta destacada</FrameLabel>
          <h2>{hero.title}</h2>
          <p>{hero.shortLine}</p>
          <div className="partner-stamp">Cocreada con {hero.partner}</div>
        </div>
        <div className="featured-folder-wrap">
          <CareerFolder item={hero} active />
        </div>
      </div>
      <div className="featured-check" style={{ opacity: label, transform: `scale(${0.82 + label * 0.18})` }}>
        <span />
      </div>
      <div className="featured-note" style={{ opacity: label }}>
        <strong>Plan corto</strong>
        <small>2 años · título oficial</small>
      </div>
    </AbsoluteFill>
  );
};

const CareerDeckScene = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const introHold = seconds(0.55, fps);
  const deckRun = seconds(9.0, fps);
  const deckFrame = Math.max(0, Math.min(deckRun, frame - introHold));
  
  // Targets are indices: 0, 3, 6, 9, 12, 15
  const reelPosition = interpolate(
    deckFrame / fps,
    [
      0, 0.8,       // Pause at 0 (Programación)
      1.4, 2.2,     // Jump to 3 (Data Science)
      2.8, 3.6,     // Jump to 6 (Quality Assurance)
      4.2, 5.0,     // Jump to 9 (Seguridad Informática)
      5.6, 6.4,     // Jump to 12 (Redes Informáticas)
      7.0, 9.0      // Jump to 15 (Cloud Administration)
    ],
    [
      0, 0,
      3, 3,
      6, 6,
      9, 9,
      12, 12,
      15, 15
    ],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    }
  );

  // First item is left-aligned (offset ~160), the rest are centered (offset 616)
  const baseOffset = interpolate(
    deckFrame / fps,
    [0, 0.8, 1.4],
    [160, 160, 616],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateRight: "clamp"
    }
  );

  const closestTarget = Math.round(reelPosition / 3) * 3;
  const activeIndex = Math.min(careerReel.length - 1, closestTarget);
  const deckEnter = easeOut(valueAt(frame, fps, 0.28, 0.82));
  const globalTime = frame / fps;
  const carouselOpacity = interpolate(globalTime, [9.5, 9.8], [1, 0], clamp);
  
  const trackX = vertical ? 0 : baseOffset - reelPosition * 452;
  const trackY = vertical ? 600 - reelPosition * 250 : (1 - deckEnter) * 22;

  const techCareers = careerReel.filter(item => item.category === "Tecnologia");
  const otherCareers = careerReel.filter(item => item.category !== "Tecnologia");

  const getGridItemStyle = (index) => {
    const start = 9.7 + index * 0.05;
    const end = start + 0.4;
    const enter = easeOut(interpolate(globalTime, [start, end], [0, 1], clamp));

    // Stacking/Gathering transition starting at frame 413 (13.766s local time)
    const transitionStart = 13.766;
    const transitionDuration = 0.6; // 18 frames
    const flyProgress = easeInOut(interpolate(globalTime, [transitionStart, transitionStart + transitionDuration], [0, 1], clamp));

    // Calculate offset to gather everything to the exact center of the grid layout
    let offsetX = 0;
    let offsetY = 0;
    if (index === 0) {
      // Tech category badge
      offsetX = 0;
      offsetY = -280;
    } else if (index >= 1 && index <= 6) {
      // Tech cards (Row 1)
      const col = index - 1;
      offsetX = (col - 2.5) * 225;
      offsetY = -180;
    } else if (index === 7) {
      // Other categories badge container
      offsetX = 0;
      offsetY = 50;
    } else {
      // Other cards (Rows 2 & 3, centered 5x2 layout)
      const col = (index - 8) % 5;
      const row = Math.floor((index - 8) / 5);
      offsetX = (col - 2) * 250;
      offsetY = row === 0 ? 160 : 420;
    }

    // Translate to center to gather the deck and apply a neat fanned rotation
    const moveX = -offsetX * flyProgress;
    const moveY = -offsetY * flyProgress;
    const fannedRotation = (index % 5 - 2) * 2.5 * flyProgress;
    const scaleFactor = 1 - flyProgress * 0.2; // Scale down slightly to pack them neatly
    const exitOpacity = interpolate(flyProgress, [0.75, 1.0], [1, 0], clamp);

    const visibleProgress = enter * exitOpacity;
    const pop = interpolate(enter, [0, 0.7, 1], [0.8, 1.05, 1], clamp);
    const baseTranslateY = (1 - enter) * 30;

    return {
      opacity: visibleProgress,
      transform: `translate(${moveX}px, ${baseTranslateY + moveY}px) rotate(${fannedRotation}deg) scale(${pop * scaleFactor})`
    };
  };

  return (
    <AbsoluteFill className="scene deck">
      <div style={{ position: 'absolute', inset: 0, transformOrigin: "center" }}>
        <CircuitField tone="purple" dense retractAt={9.5} />
      </div>
      <div className="deck-header" style={{ opacity: carouselOpacity }}>
        <Logo small />
        <FrameLabel>Explorá carreras</FrameLabel>
      </div>
      <div
        className="deck-track"
        style={{
          opacity: deckEnter * carouselOpacity,
          transform: `translate(${trackX}px, ${trackY}px)`
        }}
      >
        {careerReel.map((item, index) => (
          <CareerFolder key={item.title} item={item} index={index} active={index === activeIndex} />
        ))}
      </div>
      <div className="deck-progress" style={{ opacity: carouselOpacity }}>
        {careerReel.map((item, index) => (
          <i key={item.title} className={index === activeIndex ? "active" : ""} />
        ))}
      </div>

      <div className="deck-grid" style={{ pointerEvents: globalTime < 9.5 ? 'none' : 'auto' }}>
        <div className="grid-group">
          <div className="category-badges-container" style={{ ...getGridItemStyle(0), marginBottom: '25px' }}>
            <div className="category-badge tech">TECNOLOGÍA</div>
          </div>
          <div className="grid-group-content" style={{ maxWidth: 1350 }}>
            {techCareers.map((item, i) => (
              <div className="grid-item-wrap" key={item.title} style={getGridItemStyle(i + 1)}>
                <CareerFolder item={item} />
              </div>
            ))}
          </div>
        </div>
        <div className="grid-group" style={{ marginTop: '20px' }}>
          <div className="category-badges-container" style={{ ...getGridItemStyle(techCareers.length + 1), marginBottom: '40px' }}>
            {["Marketing", "Negocios", "Comunicación", "Gestión"].map(cat => (
              <div key={cat} className="category-badge">{cat}</div>
            ))}
          </div>
          <div className="grid-group-content" style={{ maxWidth: 1250, gap: '50px' }}>
            {otherCareers.map((item, i) => (
              <div className="grid-item-wrap" key={item.title} style={getGridItemStyle(techCareers.length + 2 + i)}>
                <CareerFolder item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MinistryGcbaLogo = () => (
  <div className="ministry-logo gcba">
    <svg viewBox="0 0 100 100" className="ministry-icon">
      <circle cx="50" cy="50" r="42" fill="none" stroke="#071822" strokeWidth="8" />
      <text x="50" y="59" fontFamily="Outfit, sans-serif" fontSize="28" fontWeight="900" fill="#071822" textAnchor="middle">BA</text>
    </svg>
    <div className="ministry-text">
      <strong>Buenos Aires Ciudad</strong>
      <span>Ministerio de Educación</span>
    </div>
  </div>
);

const MinistryNacionLogo = () => (
  <div className="ministry-logo nacion">
    <svg viewBox="0 0 100 100" className="ministry-icon">
      <circle cx="50" cy="46" r="18" fill="#FBBC05" opacity="0.15" />
      <circle cx="50" cy="46" r="8" fill="#FBBC05" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <line
            key={i}
            x1="50"
            y1="46"
            x2={50 + Math.cos((angle * Math.PI) / 180) * 15}
            y2={46 + Math.sin((angle * Math.PI) / 180) * 15}
            stroke="#FBBC05"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      <path d="M 35 68 L 65 68" stroke="#74ACDF" strokeWidth="5" strokeLinecap="round" />
      <path d="M 35 73 L 65 73" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <path d="M 35 78 L 65 78" stroke="#74ACDF" strokeWidth="5" strokeLinecap="round" />
    </svg>
    <div className="ministry-text">
      <strong>Ministerio de Educación</strong>
      <span>Presidencia de la Nación</span>
    </div>
  </div>
);

const PartnerSquare = ({ name, color, icon, frame, index, vertical }) => {
  const renderIcon = () => {
    switch (icon) {
      case "google":
        return (
          <svg viewBox="0 0 24 24" className="partner-svg" style={{ width: "64px", height: "64px" }}>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.22-.67-.35-1.37-.35-2.09v-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        );
      case "aws":
        return (
          <Img
            src={staticFile("images/amazon_logo.png")}
            className="partner-logo-img white-themed"
            style={{ width: "105px", height: "auto" }}
          />
        );
      case "microsoft":
        return (
          <svg viewBox="0 0 23 23" className="partner-svg" style={{ width: "54px", height: "54px" }}>
            <rect x="0" y="0" width="10" height="10" fill="#F25022"/>
            <rect x="11" y="0" width="10" height="10" fill="#7FBA00"/>
            <rect x="0" y="11" width="10" height="10" fill="#00A4EF"/>
            <rect x="11" y="11" width="10" height="10" fill="#FFB900"/>
          </svg>
        );
      case "hubspot":
        return (
          <Img
            src={staticFile("images/hubspot_logo.png")}
            className="partner-logo-img white-themed"
            style={{ width: "70px", height: "70px" }}
          />
        );
      case "avenga":
        return (
          <Img
            src={staticFile("images/avenga_logo.png")}
            className="partner-logo-img"
            style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "16px" }}
          />
        );
      default:
        return null;
    }
  };

  const timings = [78, 100, 123, 149, 165];
  const startTime = timings[index] !== undefined ? timings[index] : 0;
  
  const duration = 18;
  const progress = frame !== undefined ? (frame - startTime) / duration : 0;
  const eased = progress >= 0 && progress <= 1
    ? Math.sin(progress * Math.PI)
    : 0;
  
  const translateY = eased * -15;
  const scale = 1 + eased * 0.05;
  
  const defaultShadow = vertical ? 10 : 14;
  const shadowValue = defaultShadow + eased * 6;
  const shadowColor = "rgba(7, 24, 34, 0.12)";

  return (
    <div
      className="partner-square-item"
      style={{
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "center bottom",
      }}
    >
      <div
        className="partner-square-box"
        style={{
          backgroundColor: color,
          boxShadow: `${shadowValue}px ${shadowValue}px 0 ${shadowColor}`,
        }}
      >
        {renderIcon()}
      </div>
      <span className="partner-square-name">{name}</span>
    </div>
  );
};

const ProofScene = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slide: Cocreadas con empresas líderes (timing: entry 0-15, exit 194-202)
  const slideEnter = easeOut(interpolate(frame, [0, 15], [0, 1], clamp));
  const slideExit = easeOut(interpolate(frame, [194, 202], [1, 0], clamp));
  const slideOpacity = slideEnter * slideExit;
  const slideTranslateX = (1 - slideEnter) * 50 - (1 - slideExit) * 50;

  return (
    <AbsoluteFill className="scene proof">
      <CircuitField tone="white" dense />
      
      <div
        className="proof-slide"
        style={{
          opacity: slideOpacity,
          transform: `translateX(${slideTranslateX}px)`
        }}
      >
        <div className="proof-slide-content">
          <h2>Cocreadas con Empresas Líderes</h2>
          <p>Programas académicos diseñados junto a referentes globales de la industria.</p>
          <div className="partner-squares-container">
            <PartnerSquare name="Google" color="#ffffff" icon="google" frame={frame} index={0} vertical={vertical} />
            <PartnerSquare name="AWS Academy" color="#232F3E" icon="aws" frame={frame} index={1} vertical={vertical} />
            <PartnerSquare name="Microsoft" color="#ffffff" icon="microsoft" frame={frame} index={2} vertical={vertical} />
            <PartnerSquare name="HubSpot" color="#FF7A59" icon="hubspot" frame={frame} index={3} vertical={vertical} />
            <PartnerSquare name="Avenga" color="#00B2A9" icon="avenga" frame={frame} index={4} vertical={vertical} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FinalPhoto = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const photoEnter = easeOut(valueAt(frame, fps, 0.2, 0.9));

  return (
    <div className={`final-hero-photo ${vertical ? "vertical" : ""}`}>
      <Img
        src={staticFile("images/hombre_compupng.png")}
        className="final-hero-img"
        style={{
          opacity: photoEnter,
          transform: `translateY(${(1 - photoEnter) * 40}px) scale(${0.94 + photoEnter * 0.06})`,
          filter: `drop-shadow(8px 12px 24px rgba(0, 0, 0, 0.5))`,
          translate: "-4.8px 6.5px"
        }}
      />
    </div>
  );
};

const FinalScene = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Coordinated calm staggered enters with 0.9s pause between starts
  const logoEnterRaw = valueAt(frame, fps, 0.1, 0.7);
  const logoEnter = easeOut(logoEnterRaw);
  const logoTranslateY = (1 - logoEnter) * 20;

  const titleEnterRaw = valueAt(frame, fps, 0.9, 1.5);
  const titleEnter = easeOut(titleEnterRaw);
  const titleOvershoot = interpolate(titleEnterRaw, [0, 0.65, 0.88, 1], [0.92, 1.03, 0.99, 1], clamp);
  const titleTranslateY = (1 - titleEnter) * 30;

  const comenzamosEnterRaw = valueAt(frame, fps, 1.8, 2.4);
  const comenzamosEnter = easeOut(comenzamosEnterRaw);
  const comenzamosTranslateY = (1 - comenzamosEnter) * 20;

  const escribinosEnterRaw = valueAt(frame, fps, 2.7, 3.3);
  const escribinosEnter = easeOut(escribinosEnterRaw);
  const escribinosTranslateY = (1 - escribinosEnter) * 20;

  const ctaRaw = valueAt(frame, fps, 3.6, 4.2);
  const ctaOpacity = easeOut(ctaRaw);
  const ctaScale = interpolate(ctaRaw, [0, 1], [0.88, 1], clamp);
  const ctaTranslateY = (1 - ctaOpacity) * 25;

  const liftProgress = interpolate(frame, [240, 255], [0, 1], clamp);
  const liftEased = easeInOut(liftProgress);
  const liftY = liftEased * -12;
  const liftScale = 1 + liftEased * 0.04;

  const whatsappNumber = "11 4095-8118";

  return (
    <AbsoluteFill className="scene final">
      <CircuitField tone="dark" dense noChips rightOnly={!vertical} />
      
      {!vertical ? (
        <div className="final-grid-landscape">
          <div className="final-left-column">
            <div style={{ opacity: logoEnter, transform: `translateY(${logoTranslateY}px)` }}>
              <Logo />
            </div>
            <h2
              className="final-title-text"
              style={{
                opacity: titleEnter,
                transform: `translateY(${titleTranslateY}px) scale(${titleOvershoot})`,
                transformOrigin: 'left center'
              }}
            >
              Inscripciones<br />abiertas
            </h2>
            <div
              className="comenzamos-container"
              style={{
                opacity: comenzamosEnter,
                transform: `translateY(${comenzamosTranslateY}px)`,
                transformOrigin: 'left center'
              }}
            >
              ¿Comenzamos?
            </div>
            <div
              className="escribinos-whatsapp-container"
              style={{
                opacity: escribinosEnter,
                transform: `translateY(${escribinosTranslateY}px)`,
                transformOrigin: 'left center'
              }}
            >
              escribinos<br />por whatsapp
            </div>
            
            <div className="final-cta-clean" style={{ opacity: ctaOpacity, transform: `translateY(${ctaTranslateY + liftY}px) scale(${ctaScale * liftScale})`, marginTop: '10px' }}>
              <div className="whatsapp-button">
                <svg viewBox="0 0 448 512" className="whatsapp-button-icon">
                  <path fill="#ffffff" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                </svg>
                <span className="whatsapp-button-number">{whatsappNumber}</span>
              </div>
            </div>
          </div>
          
          <div className="final-right-column">
            <FinalPhoto />
          </div>
        </div>
      ) : (
        <div className="final-grid-portrait">
          <div className="final-portrait-header">
            <div style={{ opacity: logoEnter, transform: `translateY(${logoTranslateY}px)` }}>
              <Logo />
            </div>
            <h2
              className="final-portrait-header-title"
              style={{
                opacity: titleEnter,
                transform: `translateY(${titleTranslateY}px) scale(${titleOvershoot})`
              }}
            >
              Inscripciones abiertas
            </h2>
            <div
              className="comenzamos-container portrait-comenzamos"
              style={{
                opacity: comenzamosEnter,
                transform: `translateY(${comenzamosTranslateY}px)`
              }}
            >
              ¿Comenzamos?
            </div>
            <div
              className="escribinos-whatsapp-container portrait-escribinos"
              style={{
                opacity: escribinosEnter,
                transform: `translateY(${escribinosTranslateY}px)`
              }}
            >
              escribinos por whatsapp
            </div>
          </div>
          
          <div className="final-portrait-center">
            <FinalPhoto vertical />
          </div>
          
          <div
            className="final-portrait-footer"
            style={{
              opacity: ctaOpacity,
              transform: `translateY(${ctaTranslateY + liftY}px) scale(${ctaScale * liftScale})`
            }}
          >
            <div className="final-cta-clean">
              <div className="whatsapp-button">
                <svg viewBox="0 0 448 512" className="whatsapp-button-icon">
                  <path fill="#ffffff" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                </svg>
                <span className="whatsapp-button-number">{whatsappNumber}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const getWipeProgress = (frame, fps, at, duration = 0.52) =>
  easeInOut(valueAt(frame, fps, at, at + duration));

const wipeClipPath = (progress, reverse = false) => {
  const edge = reverse
    ? interpolate(progress, [0, 1], [116, -18], clamp)
    : interpolate(progress, [0, 1], [-18, 116], clamp);
  const slant = 7;

  return reverse
    ? `polygon(${edge}% 0, 100% 0, 100% 100%, ${edge + slant}% 100%)`
    : `polygon(0 0, ${edge}% 0, ${edge - slant}% 100%, 0 100%)`;
};

const BandCut = ({ at, reverse = false, color = "cyan" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = 0.52;
  const trailDelay = 0.08;
  const flashDuration = 0.06;
  const totalWindow = duration + trailDelay + 0.1;
  if (frame < seconds(at, fps) || frame > seconds(at + totalWindow, fps)) {
    return null;
  }
  const move = getWipeProgress(frame, fps, at, duration);
  const trailMove = getWipeProgress(frame, fps, at + trailDelay, duration);
  const x = interpolate(move, [0, 1], reverse ? [116, -18] : [-18, 116], clamp);
  const trailX = interpolate(trailMove, [0, 1], reverse ? [116, -18] : [-18, 116], clamp);
  const flashRaw = valueAt(frame, fps, at + duration * 0.35, at + duration * 0.35 + flashDuration);
  const flash = Math.sin(flashRaw * Math.PI);

  return (
    <AbsoluteFill className="band-cut">
      <div className={`band-plane ${color}`} style={{ transform: `translateX(${x}vw) skewX(-8deg)` }} />
      <div className={`band-trail ${color}`} style={{ transform: `translateX(${trailX}vw) skewX(-8deg)` }} />
      {flash > 0.01 && (
        <div className="transition-flash" style={{ opacity: flash * 0.08 }} />
      )}
    </AbsoluteFill>
  );
};

const VillaLuganoHeader = ({ vertical = false, exitProgress = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = easeOut(valueAt(frame, fps, 3.0, 3.3));
  const compact = easeInOut(interpolate(frame, [155, 169], [0, 1], clamp));
  const logoHeight = vertical ? 80 : 110;
  const logoWidth = logoHeight * (400 / 402);
  const fullWidth = vertical ? 880 : 1320;
  const fullHeight = vertical ? 96 : 130;
  const rightRadius = fullHeight / 2;
  const compactWidth = (vertical ? 30 : 44) + logoWidth + rightRadius + (vertical ? -40 : -48);
  const headerWidth = interpolate(compact, [0, 1], [fullWidth, compactWidth], clamp);
  const headerPaddingRight = interpolate(compact, [0, 1], [vertical ? 60 : 100, 0], clamp);
  const headerGap = interpolate(compact, [0, 1], [vertical ? 14 : 20, 0], clamp);
  const textOpacity = interpolate(compact, [0, 0.36], [1, 0], clamp);
  const slant = vertical ? 30 : 50;
  const headerClipPath =
    compact > 0.88
      ? `inset(0 round 0 ${rightRadius}px ${rightRadius}px 0)`
      : `polygon(0 0, 100% 0, calc(100% - ${slant}px) 100%, 0 100%)`;
  const enterTransform = `translateX(${(1 - appear) * -90 - exitProgress * (vertical ? 900 : 1240)}px) scale(${interpolate(appear, [0, 1], [0.96, 1], clamp)})`;
  const accentPulse = 0.7 + Math.sin(frame / 20) * 0.3;

  return (
    <div
      className="villa-lugano-header"
      style={{
        opacity: appear * (1 - exitProgress),
        width: headerWidth,
        height: fullHeight,
        paddingRight: headerPaddingRight,
        gap: headerGap,
        background: 'linear-gradient(135deg, #1a4a3a 0%, #24614e 100%)',
        clipPath: headerClipPath,
        transform: enterTransform,
        borderBottom: `3px solid rgba(46, 231, 215, ${0.5 + accentPulse * 0.3})`,
        boxShadow: `0 4px 18px rgba(26, 74, 58, 0.45), inset 0 -1px 0 rgba(46, 231, 215, ${0.15 + accentPulse * 0.1})`
      }}
    >
      <Img
        src={staticFile("images/logo-removebg-preview.png")}
        className="villa-lugano-logo"
        style={{
          height: logoHeight,
          maxWidth: "none",
          flexShrink: 0,
          filter: "brightness(0) invert(1)"
        }}
      />
      <span className="villa-lugano-text" style={{ width: vertical ? 640 : 960, opacity: textOpacity }}>
        Centro Educativo Villa Lugano
      </span>
    </div>
  );
};

const Layout = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const firstTransitionStart = 215;
  const firstTransitionAt = firstTransitionStart / fps;
  const firstWipe = getWipeProgress(frame, fps, firstTransitionAt);
  const deckClipPath = frame < firstTransitionStart
    ? "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)"
    : wipeClipPath(firstWipe, true);

  // Cinematic Portal Fly-Through transition at 628
  const secondTransitionStart = 628;
  const secondWipeProgress = getWipeProgress(frame, fps, secondTransitionStart / fps, 0.6); // 18 frames duration
  const proofScale = interpolate(secondWipeProgress, [0, 1], [0.75, 1], clamp);
  const proofOpacity = interpolate(secondWipeProgress, [0, 1], [0, 1], clamp);
  const proofBlur = interpolate(secondWipeProgress, [0, 0.5, 1], [20, 10, 0], clamp);

  // Split Door Transition at 810
  const thirdTransitionStart = 810;
  const thirdTransitionAt = thirdTransitionStart / fps;
  const thirdWipeProgress = getWipeProgress(frame, fps, thirdTransitionAt, 0.6); // 18 frames duration
  const finalClipPath = frame < thirdTransitionStart
    ? "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)"
    : splitOpenClipPath(thirdWipeProgress);

  const showBars = frame >= thirdTransitionStart && frame <= thirdTransitionStart + 22;
  const barLeft = 50 - thirdWipeProgress * 50;
  const barRight = 50 + thirdWipeProgress * 50;

  return (
    <AbsoluteFill className={vertical ? "root vertical-root" : "root"}>
      <CustomerExperienceBed />
      <Sequence from={0}>
        <Audio src={staticFile("audio/audio_teclab.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={240}>
        <Audio src={staticFile("audio/carreraslista.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={477}>
        <Audio src={staticFile("audio/marketing_gestion.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={642}>
        <Audio src={staticFile("audio/empresas_lideres.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={842}>
        <Audio src={staticFile("audio/inscripciones_abiertas.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={892}>
        <Audio src={staticFile("audio/escribinos.mp3")} volume={0.9} />
      </Sequence>
      <Sequence
        from={0}
        durationInFrames={236}
      >
        <OpeningScene vertical={vertical} />
      </Sequence>
      <Sequence
        from={firstTransitionStart}
        durationInFrames={646 - firstTransitionStart}
        style={{
          clipPath: deckClipPath,
        }}
      >
        <CareerDeckScene vertical={vertical} />
      </Sequence>
      <Sequence
        from={628}
        durationInFrames={208}
        style={{
          opacity: proofOpacity,
          transform: `scale(${proofScale})`,
          filter: proofBlur > 0.1 ? `blur(${proofBlur}px)` : undefined,
        }}
      >
        <ProofScene vertical={vertical} />
      </Sequence>
      <Sequence
        from={810}
        durationInFrames={290}
        style={{
          clipPath: finalClipPath,
        }}
      >
        <FinalScene vertical={vertical} />
      </Sequence>
      {showBars && (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
          {/* Left glowing neon bar (Cyan) */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${barLeft}%`,
              width: "12px",
              background: "#2ee7d7",
              boxShadow: "0 0 25px #2ee7d7, 0 0 50px #2ee7d7",
              transform: "translateX(-50%)"
            }}
          />
          {/* Right glowing neon bar (Purple) */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${barRight}%`,
              width: "12px",
              background: "#8e2cf2",
              boxShadow: "0 0 25px #8e2cf2, 0 0 50px #8e2cf2",
              transform: "translateX(-50%)"
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const TeclabCarreras = () => <Layout />;
export const TeclabCarrerasSocial = () => (
  <AbsoluteFill className="root vertical-root">
    <FinalScene vertical />
  </AbsoluteFill>
);
