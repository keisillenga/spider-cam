const video = document.getElementById("camera");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const status = document.getElementById("status");
let stream = null;

staetBtn.addEventListener("click", async function () {
  try {
    stream = await navigator.mediaDevices.getUserMedia ({
      video: true
    });
    video.srcObject = stream;
    status.textContent = "Camera is running!";
  } catch (error) {
    console.error(error);
    status.textContent = "Unable to access camera.";
  }
});
stopBtn.addEventListener("click", function () {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    video.srcObject = null;
    stream = null;
    status.textContent = "Camera is currently off.";
  }
});
    
    
