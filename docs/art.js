/* Orthographic glass plates. The same drawing drives the interactive cover and the films. */
function paintArt(c, t, phase, tilt = 0) {
  const { sin, cos, PI } = Math,
    glow = phase >= 1,
    fail = phase >= 2
  const mint = '#71ffce',
    ice = '#85dfff',
    gold = '#ffcc73',
    red = '#ff897b'
  function rr(x, y, w, h, r) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
  }
  function text(s, x, y, size, col, mono = true) {
    c.fillStyle = col
    c.font = mono ? '500 ' + size + 'px Plex, monospace' : '700 ' + size + 'px Display, sans-serif'
    c.fillText(s, x, y)
  }
  function grad(x, y, u, v, stops) {
    const g = c.createLinearGradient(x, y, u, v)
    for (const [a, b] of stops) g.addColorStop(a, b)
    return g
  }
  function flare(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col + 'cc')
    g.addColorStop(0.18, col + '52')
    g.addColorStop(1, col + '00')
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }
  c.save()
  c.translate(332, 268)
  // The wires meet a port on each guard.
  for (let j = 0; j < 2; j++) {
    const color = j ? (fail ? red : glow ? gold : ice) : mint
    const y = j ? 120 : -110
    for (let i = 0; i < 30; i++) {
      const k = i / 29 - 0.5
      const start = -330,
        sy = k * 204 + sin(t * 1.3 + i * 0.06) * 17
      const by = y + k * 30
      const ey = y + 22
      c.beginPath()
      c.moveTo(start, sy)
      c.bezierCurveTo(-227, sy + 70 * k, -220, by, -102, ey)
      c.strokeStyle = grad(-330, 0, -120, 0, [
        [0, color + '00'],
        [0.52, color + '48'],
        [1, color + '9a'],
      ])
      c.lineWidth = i === 15 ? 1.6 : 0.65
      c.stroke()
      const f = (t * 0.39 + i * 0.383) % 1,
        z = 1 - f
      const px = start * z ** 3 - 227 * 3 * z * z * f - 220 * 3 * z * f * f - 102 * f ** 3
      const py = sy * z ** 3 + (sy + 70 * k) * 3 * z * z * f + by * 3 * z * f * f + ey * f ** 3
      c.fillStyle = color + (f > 0.16 ? 'ac' : '22')
      c.fillRect(px, py, i % 7 ? 1.3 : 2.6, i % 7 ? 1.3 : 2.6)
    }
  }
  // Incident light, a laminated edge and an engraved inset on the top surface.
  function plate(j) {
    const color = j ? (fail ? red : glow ? gold : ice) : mint
    const time = t * 1.1 + j * 0.55,
      angle = -0.183 + sin(time) * 0.045 + tilt * 0.115
    const pitch = 0.81 + cos(time) * 0.06
    const w = 362,
      h = 212
    c.save()
    c.translate(65 + (j ? -9 : 7) + tilt * 9, (j ? 112 : -118) + 7 * sin(time))
    c.transform(cos(angle), sin(angle), 0.3 + tilt * 0.12, pitch, 0, 0)
    c.translate(-w / 2, -h / 2)
    const edge = grad(0, 0, w, 0, [
      [0, color + 'c4'],
      [0.02, '#ffffff'],
      [0.08, color + 'a0'],
      [0.27, '#152337'],
      [0.55, color + 'ac'],
      [0.82, '#061520'],
      [0.936, color],
      [0.977, '#ffffff'],
      [1, color + '65'],
    ])
    for (let l = 17; l > 0; l--) {
      rr(-l * 0.37, l, w, h, 25)
      c.fillStyle = l === 17 ? '#030a16' : edge
      c.globalAlpha = l === 17 ? 1 : 0.14
      c.fill()
      c.globalAlpha = 1
      if (l === 17 || l === 14 || l === 6) {
        c.lineWidth = 1.5
        c.strokeStyle = edge
        c.stroke()
      }
    }
    rr(0, 0, w, h, 25)
    c.fillStyle = '#08162a'
    c.fill()
    c.save()
    c.clip()
    c.fillStyle = grad(0, 0, w, h, [
      [0, color + 'b1'],
      [0.08, color + '4c'],
      [0.41, '#0a1934ac'],
      [0.77, '#0c1829cf'],
      [1, color + '91'],
    ])
    c.fillRect(0, 0, w, h)
    c.lineWidth = 0.62
    c.strokeStyle = color + '23'
    for (let k = 0; k <= w; k += 17) {
      c.beginPath()
      c.moveTo(k, 0)
      c.lineTo(k, h)
      c.stroke()
      c.beginPath()
      c.moveTo(0, k)
      c.lineTo(w, k)
      c.stroke()
    }
    const p = (sin(t * 1.22 + j) * 0.5 + 0.5) * 510 - 145
    c.fillStyle = grad(p, 0, p + 175, 44, [
      [0, '#ffffff00'],
      [0.4, color + '06'],
      [0.49, '#ffffff22'],
      [0.52, '#ffffff41'],
      [0.54, '#ffffff0d'],
      [1, '#ffffff00'],
    ])
    c.fillRect(0, 0, w, h)
    c.restore()
    for (const d of [0, 4, 12]) {
      rr(d, d, w - 2 * d, h - 2 * d, 25 - d * 0.68)
      c.lineWidth = d ? 1 : 2.5
      c.strokeStyle = d === 12 ? color + '52' : edge
      c.stroke()
    }
    text('PATCH  ' + (j ? 'B' : 'A'), 32, 48, 17, color)
    for (let i = 0; i < 22; i++) {
      c.fillStyle = color + (i % 4 ? '75' : 'ce')
      c.fillRect(253 + i * 3.4, 33, 1 + (i % 3) * 0.6, 14)
    }
    text(j ? '== 0' : '< 1', 30, 127, 78, '#f4fbff')
    text(
      j
        ? fail
          ? 'RETURNS  −2'
          : glow
            ? 'UNVERIFIED'
            : '2/2 PASSED'
        : fail
          ? 'ValueError'
          : '2/2 PASSED',
      32,
      179,
      24,
      color,
    )
    c.beginPath()
    c.arc(311, 171, 13, 0, 2 * PI)
    c.fillStyle = color + '28'
    c.fill()
    c.lineWidth = 1.6
    c.strokeStyle = color
    c.stroke()
    c.beginPath()
    if (j && fail) {
      c.moveTo(306, 166)
      c.lineTo(316, 176)
      c.moveTo(316, 166)
      c.lineTo(306, 176)
    } else if (j && glow) {
      c.moveTo(311, 164)
      c.lineTo(311, 173)
      c.moveTo(311, 175)
      c.lineTo(311, 178)
    } else {
      c.moveTo(305, 171)
      c.lineTo(310, 176)
      c.lineTo(318, 166)
    }
    c.lineWidth = 2.2
    c.stroke()
    c.globalCompositeOperation = 'screen'
    flare(w - 14, 12, 60, color)
    flare(15, h - 1, 46, color)
    flare(80 + 78 * sin(t * 1.1), h + 13, 18, color)
    c.restore()
  }
  plate(1)
  plate(0)
  c.restore()
}
