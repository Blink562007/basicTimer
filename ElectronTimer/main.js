const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 214,
    height: 228,
    resizable: true, // Changed to true for debugging
    maximizable: false,
    fullscreenable: false,
    frame: true, // Changed to true so you can see the window
    transparent: false,
    backgroundColor: '#ffffff',
    webPreferences: {
      contextIsolation: true
    }
  });

  win.loadFile("index.html");
  win.webContents.openDevTools(); // Open DevTools for debugging
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});