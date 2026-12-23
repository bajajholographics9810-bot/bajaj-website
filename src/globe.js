import { land } from "./land";
export function createGlobe(globe, pin, earth) {
  // Orthographic projection. Coastlines from Natural Earth, 1:110m.
  const g = globe.getContext("2d"),
    rad = Math.PI / 180;
  globe.width = globe.height = 1000;
  const R = 449,
    lat0 = 17 * rad;
  let angle = 65;
  function project(lon, lat) {
    const a = (lon - angle) * rad,
      b = lat * rad,
      c = Math.cos(b),
      s = Math.sin(b);
    return [
      500 + R * c * Math.sin(a),
      500 - R * (Math.cos(lat0) * s - Math.sin(lat0) * c * Math.cos(a)),
      Math.sin(lat0) * s + Math.cos(lat0) * c * Math.cos(a),
    ];
  }
  function dot(x, y, r, fill) {
    g.fillStyle = fill;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  let ocean = g.createRadialGradient(400, 320, 30, 500, 500, R);
  ocean.addColorStop(0, "#175db4");
  ocean.addColorStop(0.85, "#052856");
  ocean.addColorStop(1, "#1167b6");
  g.shadowColor = "#1d9dff";
  g.shadowBlur = 42;
  dot(500, 500, R, ocean);
  g.shadowBlur = 0;
  g.strokeStyle = "#66deff";
  g.lineWidth = 2;
  g.stroke();
  function gridline(fn) {
    g.beginPath();
    let active = false;
    for (let t = -180; t <= 180; t++) {
      const [x, y, z] = fn(t);
      if (z > 0) {
        if (active) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      active = z > 0;
    }
    g.strokeStyle = "#91caff42";
    g.lineWidth = 1;
    g.stroke();
  }
  const base = g.getImageData(0, 0, 1000, 1000);
  function render() {
    g.putImageData(base, 0, 0);
    for (let i = -180; i < 180; i += 15) {
      gridline((t) => project(i, t / 2));
      if (Math.abs(i) < 90) gridline((t) => project(t, i));
    }
    g.fillStyle = "#65d5ff";
    g.beginPath();
    for (const [lon, lat] of points) {
      const [x, y, z] = project(lon, lat);
      if (z > 0) {
        g.moveTo(x + 3.2, y);
        g.arc(x, y, 1.4 + 1.8 * z, 0, Math.PI * 2);
      }
    }
    g.fill();
    const [px, py, depth] = project(77.04, 28.41);
    pin.hidden = depth < 0.16;
    if (depth < 0.16) return;
    dot(px, py, 38, "#ff9d365c");
    dot(px, py, 20, "white");
    dot(px, py, 13, "#ff7000");
    earth.style.setProperty("--x", px / 10 + "%");
    earth.style.setProperty("--y", py / 10 + "%");
  }
  const points = [];
  for (let lat = -88; lat < 89; lat += 1.15) {
    const step = 1.15 / Math.cos(lat * rad);
    for (const ring of land) {
      const hits = [];
      for (let i = 1; i < ring.length; i++) {
        const [a, b] = ring[i - 1],
          [c, d] = ring[i];
        if (b > lat !== d > lat) hits.push(a + ((lat - b) * (c - a)) / (d - b));
      }
      hits.sort((a, b) => a - b);
      for (let i = 0; i < hits.length; i += 2)
        for (
          let lon = Math.ceil(hits[i] / step) * step;
          lon < hits[i + 1];
          lon += step
        ) {
          points.push([lon, lat]);
        }
    }
  }

  render();
  return {
    rotate(degrees) {
      angle = (angle + degrees) % 360;
      render();
    },
    reset() {
      angle = 65;
      render();
    },
  };
}
