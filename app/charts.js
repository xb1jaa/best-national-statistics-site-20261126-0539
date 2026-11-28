// Britain in Numbers — charts.
// Small hand-rolled SVG charts, drawn from the figures in data.js.
// No library, no network: everything is computed here at render time.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}

function textEl(x, y, content, attrs = {}) {
  const el = svgEl('text', { x, y, ...attrs });
  el.textContent = content;
  return el;
}

// Vertical bar chart. Handles negative values (bars hang below the zero line).
// data: [{ label, value }], opts: { height, unit, decimals, colour, negativeColour }
export function barChart(data, opts = {}) {
  const width = 640;
  const height = opts.height ?? 260;
  const padTop = 26;
  const padBottom = 30;
  const padSide = 8;
  const decimals = opts.decimals ?? 1;
  const unit = opts.unit ?? '%';
  const colour = opts.colour ?? '#1b3a5c';
  const negColour = opts.negativeColour ?? '#b3402e';

  const max = Math.max(0, ...data.map((d) => d.value));
  const min = Math.min(0, ...data.map((d) => d.value));
  const range = max - min || 1;
  const plotH = height - padTop - padBottom;
  const zeroY = padTop + (max / range) * plotH;
  const slot = (width - padSide * 2) / data.length;
  const barW = Math.min(46, slot * 0.62);

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'chart',
    role: 'img',
    'aria-label': opts.label ?? 'Bar chart',
  });

  // zero line
  svg.appendChild(svgEl('line', { x1: padSide, x2: width - padSide, y1: zeroY, y2: zeroY, class: 'chart-axis' }));

  data.forEach((d, i) => {
    const cx = padSide + slot * i + slot / 2;
    const h = (Math.abs(d.value) / range) * plotH;
    const y = d.value >= 0 ? zeroY - h : zeroY;
    const rect = svgEl('rect', {
      x: cx - barW / 2, y, width: barW, height: Math.max(h, 1.5),
      fill: d.value >= 0 ? colour : negColour, rx: 2,
    });
    svg.appendChild(rect);
    const shown = (d.value > 0 ? '+' : '') + d.value.toFixed(decimals) + unit;
    // Negative bars hang below the zero line; a tall one leaves no room
    // for a label underneath without hitting the axis labels, so the value
    // goes inside the bar, in white, near its foot. Short bars keep the
    // label underneath as usual.
    let labelY;
    let labelClass = 'chart-value';
    if (d.value < 0 && h >= 22) {
      labelY = y + h - 6;
      labelClass = 'chart-value-white';
    } else if (d.value >= 0) {
      labelY = y - 7;
    } else {
      labelY = y + h + 15;
    }
    const val = textEl(cx, labelY, shown, { 'text-anchor': 'middle', class: labelClass });
    svg.appendChild(val);
    svg.appendChild(textEl(cx, height - 10, d.label, { 'text-anchor': 'middle', class: 'chart-label' }));
  });
  return svg;
}

// Line chart with dots. data: [{ label, value }], opts: { height, target }
export function lineChart(data, opts = {}) {
  const width = 640;
  const height = opts.height ?? 260;
  const padTop = 26;
  const padBottom = 30;
  const padLeft = 34;
  const padRight = 12;
  const decimals = opts.decimals ?? 1;
  const unit = opts.unit ?? '%';

  const values = data.map((d) => d.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (opts.target !== undefined) {
    min = Math.min(min, opts.target);
    max = Math.max(max, opts.target);
  }
  const span = (max - min || 1) * 1.25;
  min -= span * 0.1;
  max += span * 0.1;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const x = (i) => padLeft + (i / (data.length - 1)) * plotW;
  const y = (v) => padTop + ((max - v) / (max - min)) * plotH;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'chart',
    role: 'img',
    'aria-label': opts.label ?? 'Line chart',
  });

  // target line (e.g. the 2% inflation target)
  if (opts.target !== undefined) {
    svg.appendChild(svgEl('line', {
      x1: padLeft, x2: width - padRight, y1: y(opts.target), y2: y(opts.target), class: 'chart-target',
    }));
    svg.appendChild(textEl(width - padRight, y(opts.target) - 6, `Target ${opts.target.toFixed(decimals)}${unit}`, {
      'text-anchor': 'end', class: 'chart-target-label',
    }));
  }

  const points = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('polyline', { points, class: 'chart-line' }));
  data.forEach((d, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(d.value), r: 3.2, class: 'chart-dot' }));
  });

  // label every third point and the last one
  data.forEach((d, i) => {
    if (i % 3 === 0 || i === data.length - 1) {
      // The last label sits at the chart's right edge, so anchor it to the
      // end; the first label anchors to the start. Otherwise centred labels
      // would run past the edge and clip.
      const anchor = i === data.length - 1 ? 'end' : i === 0 ? 'start' : 'middle';
      svg.appendChild(textEl(x(i), height - 10, d.label, { 'text-anchor': anchor, class: 'chart-label' }));
    }
  });
  // value labels on first, peak and last points
  const peak = data.reduce((a, b) => (b.value > a.value ? b : a), data[0]);
  const show = new Set([data[0], peak, data[data.length - 1]]);
  data.forEach((d, i) => {
    if (show.has(d)) {
      svg.appendChild(textEl(x(i), y(d.value) - 9, d.value.toFixed(decimals) + unit, {
        'text-anchor': 'middle', class: 'chart-value',
      }));
    }
  });
  return svg;
}

// Horizontal bars. data: [{ label, value, suffix }] — value is a share in %.
export function hbarChart(data, opts = {}) {
  const width = 640;
  const rowH = 34;
  const labelW = 150;
  const valueW = 52;
  const height = data.length * rowH + 14;
  const max = Math.max(...data.map((d) => d.value));
  const barMax = width - labelW - valueW - 8;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'chart',
    role: 'img',
    'aria-label': opts.label ?? 'Horizontal bar chart',
  });

  data.forEach((d, i) => {
    const cy = 14 + i * rowH + rowH / 2;
    svg.appendChild(textEl(labelW - 10, cy + 4, d.label, { 'text-anchor': 'end', class: 'chart-label' }));
    const w = Math.max((d.value / max) * barMax, 2);
    svg.appendChild(svgEl('rect', {
      x: labelW, y: cy - 9, width: w, height: 18, rx: 2,
      fill: opts.colour ?? '#1b3a5c',
    }));
    const shown = d.suffix ?? d.value.toFixed(1) + '%';
    // The value usually sits just past the bar's end. If it would run past
    // the chart's edge, it goes inside the bar instead, right-aligned, white.
    const textW = shown.length * 7.5;
    const outsideX = labelW + w + 8;
    if (outsideX + textW > width - 4 && w > textW + 16) {
      svg.appendChild(textEl(labelW + w - 8, cy + 4, shown, { 'text-anchor': 'end', class: 'chart-value-white' }));
    } else {
      svg.appendChild(textEl(outsideX, cy + 4, shown, { class: 'chart-value' }));
    }
  });
  return svg;
}

// Simple population-style bars with absolute numbers, scaled to the largest.
export function peopleBars(data, opts = {}) {
  const width = 640;
  const rowH = 36;
  const labelW = 170;
  const valueW = 90;
  const height = data.length * rowH + 14;
  const max = Math.max(...data.map((d) => d.value));
  const barMax = width - labelW - valueW - 8;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'chart',
    role: 'img',
    'aria-label': opts.label ?? 'Bar chart',
  });

  data.forEach((d, i) => {
    const cy = 14 + i * rowH + rowH / 2;
    svg.appendChild(textEl(labelW - 10, cy + 4, d.label, { 'text-anchor': 'end', class: 'chart-label' }));
    const w = Math.max((d.value / max) * barMax, 2);
    svg.appendChild(svgEl('rect', {
      x: labelW, y: cy - 9, width: w, height: 18, rx: 2,
      fill: opts.colour ?? '#1b3a5c',
    }));
    svg.appendChild(textEl(labelW + w + 8, cy + 4, d.display, { class: 'chart-value' }));
  });
  return svg;
}
