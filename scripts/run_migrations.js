const { execSync } = require("child_process");

function runMigrations() {
  console.log("Running database migrations...");

  try {
    execSync("npx drizzle-kit push", { stdio: "inherit" });
    console.log("Migrations complete.");
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exit(1);
  }
}

runMigrations();
