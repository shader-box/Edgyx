// The loopback server supplies the platform for each module route.
export function nexusOnTop() {
  const status = document.getElementById("status");
  if (!status) throw new Error("Missing local status element");
  status.textContent = "Local login succeeded. Selected module: " + platform;
}
