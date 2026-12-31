type Profile = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};
export function quality() {
  const device = navigator as Profile;
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    device.connection?.saveData ||
    (device.deviceMemory ?? 8) <= 2
  )
    return "static";
  if (
    innerWidth < 900 ||
    (device.hardwareConcurrency ?? 4) < 6 ||
    (device.deviceMemory ?? 8) <= 4
  )
    return "balanced";
  return "high";
}
