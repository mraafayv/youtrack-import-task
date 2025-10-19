export function convertIssueToYoutrack(issues) {
  const convertedIssues = issues?.map((issue) => {
    return {
      id: issue?.id,
      title: issue?.title,
      status: issue?.state,
      description: issue?.body,
    };
  });

  return convertedIssues;
}
