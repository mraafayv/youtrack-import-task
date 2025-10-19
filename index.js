import githubService from "./services/githubService.js";
import { convertIssueToYoutrack } from "./utils/dataMapper.js";

async function main() {
  const githubIssues = await githubService.fetchAllIssues(
    process.env.AUTHOR,
    process.env.REPOSITORY
  );

  const convertedIssues = convertIssueToYoutrack(githubIssues);
}
main();
