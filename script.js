document.getElementById('testButton').addEventListener('click', async () => {
  const resultEl = document.getElementById('apiResult');
  try {
    const data = {
      message: "Agent AI attivo 🚀",
      status: "online",
      timestamp: new Date().toISOString()
    };
    resultEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    resultEl.textContent = "Errore: " + err;
  }
});