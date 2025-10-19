import "dotenv/config";
import { Octokit } from "octokit";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

async function fetchAllIssues(owner, repo) {
  try {
    const res = await octokit.request("GET /repos/{owner}/{repo}/issues", {
      owner,
      repo,
      headers: {
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });
    
    return res.data;
  } catch (e) {
    console.error("Error: ", e.response.data);
  }
}

export default { fetchAllIssues };
