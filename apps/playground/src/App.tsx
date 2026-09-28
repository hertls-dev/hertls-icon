import { useMemo, useState } from "react";
import type { IconWeight } from "@hertls/icons-core";
import { Camera } from "@hertls/icons-react";

const WEIGHTS: IconWeight[] = ["thin", "light", "regular", "bold", "fill", "duotone"];

export default function App() {
  const [size, setSize] = useState(56);
  const [color, setColor] = useState("#171717");
  const [secondaryColor, setSecondaryColor] = useState("#ec5b3f");
  const [mirrored, setMirrored] = useState(false);
  const sourcePath = useMemo(() => "icons/camera/<weight>.svg", []);

  return (
    <main className="shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">HERTLS / ICON SYSTEM</p>
          <h1>One semantic icon.<br />Six designed expressions.</h1>
          <p className="lede">
            24x24 SVG sources become a typed React <code>WeightsMap</code>. The browser receives
            real inline SVG nodes in the HTML DOM.
          </p>
        </div>
        <div className="hero-symbol" aria-hidden="true">
          <Camera size={128} weight="duotone" color={color} secondaryColor={secondaryColor} />
        </div>
      </header>

      <section className="controls" aria-label="Icon controls">
        <label className="control control-range">
          <span>Size</span>
          <input
            type="range"
            min="20"
            max="112"
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
          />
          <output>{size}px</output>
        </label>
        <label className="control color-control">
          <span>Primary</span>
          <input type="color" value={color} onChange={(event) => setColor(event.target.value)} />
        </label>
        <label className="control color-control">
          <span>Secondary</span>
          <input type="color" value={secondaryColor} onChange={(event) => setSecondaryColor(event.target.value)} />
        </label>
        <label className="control check-control">
          <input type="checkbox" checked={mirrored} onChange={(event) => setMirrored(event.target.checked)} />
          <span>Mirror</span>
        </label>
      </section>

      <section className="weight-grid" aria-label="Camera icon weights">
        {WEIGHTS.map((weight) => (
          <article className="icon-card" key={weight}>
            <div className="icon-stage">
              <Camera
                size={size}
                weight={weight}
                color={color}
                secondaryColor={secondaryColor}
                mirrored={mirrored}
                title={`Camera ${weight}`}
              />
            </div>
            <div className="card-meta">
              <strong>{weight}</strong>
              <code>{sourcePath.replace("<weight>", weight)}</code>
            </div>
          </article>
        ))}
      </section>

      <section className="contract">
        <div>
          <p className="eyebrow">COMPONENT CONTRACT</p>
          <h2>Weight selects geometry.</h2>
          <p>
            <code>strokeWidth</code> is only a runtime override. Fill and duotone remain independent
            surface geometries.
          </p>
        </div>
        <pre><code>{`<Camera weight="regular" size={32} />\n<Camera weight="bold" size={32} />\n<Camera weight="fill" size={32} />\n<Camera weight="duotone" secondaryColor="#ec5b3f" />`}</code></pre>
      </section>
    </main>
  );
}
