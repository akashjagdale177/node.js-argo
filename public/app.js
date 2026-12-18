const $ = (id) => document.getElementById(id);

const icons = ["GH", "CI", "DK", "DH", "K8", "CD"];

function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${days}d ${hours}h ${minutes}m`;
}

async function loadDashboard() {
  $("appStatus").textContent = "Checking...";

  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) throw new Error("API request failed");

    const data = await response.json();

    $("appStatus").textContent = "Healthy";
    $("appStatus").style.color = "#34d399";
    $("appVersion").textContent = `v${data.version}`;
    $("environment").textContent = data.environment;
    $("uptime").textContent = formatUptime(data.uptimeSeconds);
    $("hostname").textContent = data.hostname;
    $("platform").textContent = data.platform;
    $("startedAt").textContent = new Date(data.startedAt).toLocaleString();

    $("pipelineList").innerHTML = data.pipeline.map((item, index) => `
      <div class="pipeline-item">
        <div class="pipeline-icon">${icons[index] || "✓"}</div>
        <div class="pipeline-info">
          <strong>${item.name}</strong>
          <small>${item.detail}</small>
        </div>
        <span class="configured">${item.state.toUpperCase()}</span>
      </div>
    `).join("");
  } catch (error) {
    $("appStatus").textContent = "Unavailable";
    $("appStatus").style.color = "#fb7185";
    $("pipelineList").innerHTML =
      '<div class="loading">Unable to load application status. Check the application health.</div>';
  }
}

$("refreshBtn").addEventListener("click", loadDashboard);
loadDashboard();
setInterval(loadDashboard, 30000);
