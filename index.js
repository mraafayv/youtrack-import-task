import githubService from "./services/githubService.js";

async function main() {
  githubService.fetchAllIssues(process.env.AUTHOR, process.env.REPOSITORY);
}
main();
