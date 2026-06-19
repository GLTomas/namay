import { rmSync } from "fs";

try {
  rmSync(".next", { recursive: true, force: true });
  console.log("Removed .next cache");
} catch (error) {
  if (error instanceof Error && "code" in error && error.code === "EPERM") {
    console.error(
      "\nCannot delete .next — another dev server is still running.\n" +
        "Stop it first (Ctrl+C in the terminal running npm run dev), then retry.\n"
    );
  } else {
    console.error(error);
  }
  process.exit(1);
}
