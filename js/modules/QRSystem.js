import { checkContact } from "./contacts.js";

const QRBox = document.querySelector("#QRBox");
const reader = document.querySelector("#reader");

export function generateQRCode(data) {
  QRBox.innerHTML = "";
  new QRCode(QRBox, {
    text: data,
    width: 180,
    height: 180,
    colorDark: "#0866F5",
    colorLight: "#FFFFFF",
    correctLevel: QRCode.CorrectLevel.H,
  });
}
let html5QrCode = null;
let isScanning = false;
let isProcessing = false;
// START QR SCANNER
export async function startQRScanner() {
  if (isScanning) return;
  try {
    html5QrCode = new Html5Qrcode("reader");
    isScanning = true;
    isProcessing = false;
    await html5QrCode.start(
      { facingMode: "environment" },
      {
        fps: 10,

        qrbox: (viewfinderWidth, viewfinderHeight) => {
          const size = Math.floor(
            Math.min(viewfinderWidth, viewfinderHeight) * 0.6,
          );

          return {
            width: size,
            height: size,
          };
        },
      },
      async function (decodedText, decodedResult) {
        if (isProcessing) return;
        isProcessing = true;
        console.log("QR Code:", decodedText);
        // Stop scanner after successful scan
        await stopQRScanner();
        // Handle scanned QR data
        handleScannedQR(decodedText);
      },
      function (errorMessage) {
        // Normal scanning errors are ignored
      },
    );
  } catch (error) {
    console.error("Scanner error:", error);
    isScanning = false;
    html5QrCode = null;
  }
}
// STOP QR SCANNER
export async function stopQRScanner() {
  if (!html5QrCode || !isScanning) return;
  try {
    await html5QrCode.stop();
    html5QrCode.clear();
    html5QrCode = null;
    isScanning = false;
  } catch (error) {
    console.error("Stop scanner error:", error);
  }
}
// HANDLE SCANNED QR DATA
export function handleScannedQR(decodedText) {
  try {
    const qrData = JSON.parse(decodedText);
    console.log(qrData);
    checkContact(qrData);
    // Continue with DELTA contact verification
  } catch (error) {
    console.error("Invalid QR code:", error);
  }
}
