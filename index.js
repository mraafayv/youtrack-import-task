import githubService from "./services/githubService.js";
import youtrackService from "./services/youtrackService.js";
import { convertIssueToYoutrack } from "./utils/dataMapper.js";

async function main() {
  const githubIssues = await githubService.fetchAllIssues(
    process.env.AUTHOR,
    process.env.REPOSITORY
  );

  const convertedIssues = convertIssueToYoutrack(githubIssues);

  youtrackService.importIssuesToYoutrack(
    convertedIssues,
    process.env.YOUTRACK_PROJECT_BASE_URL,
    process.env.YOUTRACK_PROJECT_ID,
    process.env.YOUTRACK_AUTH_TOKEN
  );
}
main();
