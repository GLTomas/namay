import { rmSync } from "fs";
import { execSync } from "child_process";

function killDevServers() {
  if (process.platform !== "win32") {
    return;
  }

  for (const port of [3000, 3001, 3002]) {
    try {
      const output = execSync(
        `netstat -ano | findstr :${port}`,
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
      );

      const pids = new Set(
        output
          .split("\n")
          .map((line) => line.trim().split(/\s+/).pop())
          .filter((pid) => pid && /^\d+$/.test(pid))
      );

      for (const pid of pids) {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
        } catch {
          // Process may already be gone.
        }
      }
    } catch {
      // No process on this port.
    }
  }
}

function removeNextCache() {
  rmSync(".next", { recursive: true, force: true });
}

killDevServers();

try {
  removeNextCache();
  console.log("Removed .next cache");
} catch (error) {
  if (error instanceof Error && "code" in error && error.code === "EPERM") {
    console.error(
      "\nCannot delete .next — stop all npm run dev terminals (Ctrl+C), then retry.\n"
    );
    process.exit(1);
  }

  throw error;
}
