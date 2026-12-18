/** The seven-lobed temple arch, as a clip-path for pictures. */
export const archClip = (() => {
  const points = ["0% 100%"], spring = 36;
  for (let i = 0; i <= 98; i++) {
    const angle = Math.PI * (1 - i / 98), lobe = 0.9 + 0.1 * Math.sqrt(Math.abs(Math.sin(7 * angle))), crown = Math.exp(-(((angle - Math.PI / 2) / 0.1) ** 2)) * 4;
    points.push(`${(50 + Math.cos(angle) * 50 * lobe).toFixed(2)}% ${Math.max(0, spring + 3 - Math.sin(angle) * spring * lobe - crown).toFixed(2)}%`);
  }
  return `polygon(${[...points, "100% 100%"].join(",")})`;
})();
