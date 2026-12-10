import { SerialPort } from "serialport";

try {
  const ports = await SerialPort.list();
  if (ports.length === 0) {
    console.log("Geen seriële poorten gevonden.");
  }
  for (const port of ports) {
    console.log([port.path, port.manufacturer, port.vendorId, port.productId]
      .filter(Boolean)
      .join(" | "));
  }
} catch (error) {
  console.error("Poorten opvragen mislukt:", error.message);
  process.exitCode = 1;
}
