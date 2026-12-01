export const gakoa = (t?: string): string => (t ?? '').trim().toLowerCase();

export function desberdinak(zerrenda: (string | undefined)[]): string[] {
  const mapa = new Map<string, string>();

  for (const item of zerrenda) {
    const garbia = (item ?? '').trim();
    if (!garbia) continue;

    const k = garbia.toLowerCase();
    const aurrekoa = mapa.get(k);

    if (!aurrekoa || (aurrekoa === aurrekoa.toUpperCase() && garbia !== garbia.toUpperCase())) {
      mapa.set(k, garbia);
    }
  }

  return [...mapa.values()].sort((a, b) => a.localeCompare(b, 'eu'));
}

export function lurraldeDesberdinak(zerrenda: (string | undefined)[]): string[] {
  const garbiak = desberdinak(zerrenda).sort((a, b) => a.length - b.length);
  const emaitza: string[] = [];

  for (const item of garbiak) {
    const k = gakoa(item);
    const badago = emaitza.some((e) => k.includes(gakoa(e)));
    if (!badago) {
      emaitza.push(item);
    }
  }

  return emaitza.sort((a, b) => a.localeCompare(b, 'eu'));
}
