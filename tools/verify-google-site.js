// One-time setup for the dedicated account. Only a public HTML filename leaves this job.
const site = { type: "SITE", identifier: "https://appliance.riverye.com/" };

async function verify(mode) {
  if (!["issue", "verify"].includes(mode) || !process.env.GOOGLE_ACCESS_TOKEN) throw new Error("Missing verification parameters");
  const issue = mode === "issue";
  const action = issue ? "token" : "webResource?verificationMethod=FILE";
  const response = await fetch("https://www.googleapis.com/siteVerification/v1/" + action, {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.GOOGLE_ACCESS_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(issue ? { site, verificationMethod: "FILE" } : { site }),
    redirect: "error",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("Site verification HTTP " + response.status);
  const data = await response.json().catch(() => { throw new Error("Invalid Site Verification response"); });
  if (issue) {
    if (data.method !== "FILE" || typeof data.token !== "string" || !/^google[0-9a-f]{16}\.html$/.test(data.token)) {
      throw new Error("Invalid Google filename");
    }
    return data.token;
  }
  if (data.site?.type !== site.type || data.site.identifier !== site.identifier) throw new Error("Unexpected property");
  console.log("Google verified HTTPS property " + site.identifier);
}

if (require.main === module) {
  verify(process.argv[2]).then((file) => {
    if (file) {
      require("node:fs").appendFileSync(process.env.GITHUB_OUTPUT, "proof=" + file + "\n");
      console.log("Public verification file " + file);
    }
  }).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
module.exports = verify;
