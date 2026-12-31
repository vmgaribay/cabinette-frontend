/**
 * WeightsProxies.tsx
 *
 * React component for adjusting weights and selecting proxies for scoring.
 * - Provides sliders for adjusting weights.
 * - Provides dropdowns for selecting proxies.
 * - Notifies parent of changes.
 *
 * Props:
 * - demandWeight: Current weight for demand.
 * - setDemandWeight: Callback to update demand weight.
 * - competitionWeight: Current weight for competition.
 * - setCompetitionWeight: Callback to update competition weight.
 * - proximityWeight: Current weight for proximity.
 * - setProximityWeight: Callback to update proximity weight.
 * - accessibilityWeight: Current weight for accessibility.
 * - setAccessibilityWeight: Callback to update accessibility weight.
 * - demandProxy: Currently selected demand proxy.
 * - setDemandProxy: Callback to update demand proxy.
 * - demandMetric: Currently selected demand metric.
 * - setDemandMetric: Callback to update demand metric.
 * - competitionProxy: Currently selected competition proxy.
 * - setCompetitionProxy: Callback to update competition proxy.
 * - proximityProxy: Currently selected proximity proxy.
 * - setProximityProxy: Callback to update proximity proxy.
 */
const demandProxies = [
  { label: "Proximate Parks", value: "Proximate Parks" },
  { label: "Nearest Park", value: "Nearest Park" },
];
const demandMetrics = [
  { label: "Minimum", value: "Minimum" },
  { label: "Maximum", value: "Maximum" },
  { label: "Average", value: "Average" },
];
const competitionProxies = [
  { label: "Lodging Near Site", value: "Lodging Near Site" },
  {
    label: "Lodging Near Proximate Parks",
    value: "Lodging Near Proximate Parks",
  },
];
const proximityProxies = [
  {
    label: "Avg. Distance to Proximate Parks",
    value: "Avg. Distance to Proximate Parks",
  },
  { label: "Distance to Nearest Park", value: "Distance to Nearest Park" },
];
const accessibilityProxies = [
  { label: "Distance to Nearest Road", value: "Distance to Nearest Road" },
];

/**
 * WeightsProxies component for adjusting weights and selecting proxies.
 * @param {Object} props
 * @param {number} props.demandWeight - Current weight for demand.
 * @param {(v: number) => void} props.setDemandWeight - Callback to update demand weight.
 * @param {number} props.competitionWeight - Current weight for competition.
 * @param {(v: number) => void} props.setCompetitionWeight - Callback to update competition weight.
 * @param {number} props.proximityWeight - Current weight for proximity.
 * @param {(v: number) => void} props.setProximityWeight - Callback to update proximity weight.
 * @param {number} props.accessibilityWeight - Current weight for accessibility.
 * @param {(v: number) => void} props.setAccessibilityWeight - Callback to update accessibility weight.
 * @param {string} props.demandProxy - Currently selected demand proxy.
 * @param {(v: string) => void} props.setDemandProxy - Callback to update demand proxy.
 * @param {string} props.demandMetric - Currently selected demand metric.
 * @param {(v: string) => void} props.setDemandMetric - Callback to update demand metric.
 * @param {string} props.competitionProxy - Currently selected competition proxy.
 * @param {(v: string) => void} props.setCompetitionProxy - Callback to update competition proxy.
 * @param {string} props.proximityProxy - Currently selected proximity proxy.
 * @param {(v: string) => void} props.setProximityProxy - Callback to update proximity proxy.
 * @returns {JSX.Element}
 */
export default function WeightsProxies({
  demandWeight,
  setDemandWeight,
  competitionWeight,
  setCompetitionWeight,
  proximityWeight,
  setProximityWeight,
  accessibilityWeight,
  setAccessibilityWeight,
  demandProxy,
  setDemandProxy,
  demandMetric,
  setDemandMetric,
  competitionProxy,
  setCompetitionProxy,
  proximityProxy,
  setProximityProxy,
}: {
  demandWeight: number;
  setDemandWeight: (v: number) => void;
  competitionWeight: number;
  setCompetitionWeight: (v: number) => void;
  proximityWeight: number;
  setProximityWeight: (v: number) => void;
  accessibilityWeight: number;
  setAccessibilityWeight: (v: number) => void;
  demandProxy: string;
  setDemandProxy: (v: string) => void;
  demandMetric: string;
  setDemandMetric: (v: string) => void;
  competitionProxy: string;
  setCompetitionProxy: (v: string) => void;
  proximityProxy: string;
  setProximityProxy: (v: string) => void;
}) {
  return (
    <div>
      <h3>Adjustable Weights and Proxies</h3>
      <div className="proxy-row">
        <label htmlFor="demand-weight">Demand Weight: </label>
        <span>{demandWeight}</span>
        <input
          id="demand-weight"
          className="slider"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={demandWeight}
          onChange={(e) => setDemandWeight(Number(e.target.value))}
        />
        <select
          id="demand-proxy"
          className="drop-down"
          value={demandProxy}
          onChange={(e) => setDemandProxy(e.target.value)}
        >
          {demandProxies.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          id="demand-metric"
          className="drop-down"
          value={demandMetric}
          onChange={(e) => setDemandMetric(e.target.value)}
        >
          {demandMetrics.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="proxy-row">
        <label htmlFor="competition-weight">Competition Weight: </label>
        <span>{competitionWeight}</span>
        <input
          id="competition-weight"
          className="slider"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={competitionWeight}
          onChange={(e) => setCompetitionWeight(Number(e.target.value))}
        />
        <select
          id="competition-proxy"
          className="drop-down"
          value={competitionProxy}
          onChange={(e) => setCompetitionProxy(e.target.value)}
        >
          {competitionProxies.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="proxy-row">
        <label htmlFor ="proximity-weight">Proximity Weight: </label>
        <span>{proximityWeight}</span>
        <input
          id="proximity-weight"
          className="slider"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={proximityWeight}
          onChange={(e) => setProximityWeight(Number(e.target.value))}
        />
        <select
          id="proximity-proxy"
          className="drop-down"
          value={proximityProxy}
          onChange={(e) => setProximityProxy(e.target.value)}
        >
          {proximityProxies.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="proxy-row">
        <label htmlFor="accessibility-weight">Accessibility Weight: </label>
        <span>{accessibilityWeight}</span>
        <input
          id="accessibility-weight"
          className="slider"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={accessibilityWeight}
          onChange={(e) => setAccessibilityWeight(Number(e.target.value))}
        />
        <span
          style={{
            marginLeft: 8,
            fontFamily: "Lucida Sans, Perpetua, serif",
            fontSize: 13,
            paddingLeft: 11,
          }}
        >
          {accessibilityProxies[0].label}
        </span>
      </div>
    </div>
  );
}
