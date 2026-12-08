// Static export for GitHub Pages: API routes can't be exported, so move them aside during the build.
import { renameSync, existsSync, rmSync } from "fs";
import { execSync } from "child_process";
const hold = ".api_hold";
if (existsSync(hold)) rmSync(hold, { recursive: true });
renameSync("app/api", hold);
try { execSync("npx next build", { stdio: "inherit", env: { ...process.env, STATIC: "1" } }); }
finally { renameSync(hold, "app/api"); }
