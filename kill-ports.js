// Kills any processes holding ports needed by MindEdge before dev starts
const { execSync } = require('child_process');
const ports = [3001, 5173];

for (const port of ports) {
  try {
    const out = execSync('netstat -ano').toString();
    const lines = out.split('\n').filter(l => l.includes(`:${port} `) && l.includes('LISTENING'));
    for (const line of lines) {
      const pid = line.trim().split(/\s+/).pop();
      if (pid && /^\d+$/.test(pid) && pid !== '0') {
        try {
          execSync(`taskkill /F /PID ${pid}`);
          console.log(`Freed port ${port} (PID ${pid})`);
        } catch (_) {}
      }
    }
  } catch (_) {}
}
