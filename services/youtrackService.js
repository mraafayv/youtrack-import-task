async function importIssuesToYoutrack(
  issues,
  youtrackUrl,
  projectId,
  authToken
) {
  const endpoint = `${youtrackUrl}/api/issues?fields=id,summary,project(name)`;
  const headers = {
    Authorization: `Bearer ${authToken}`,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  for (const issue of issues) {
    const youtrackIssue = {
      project: { id: projectId },
      description: issue.description,
      customFields: [
        {
          name: "State",
          value: issue.state,
          $type: "SingleEnumIssueCustomField",
        },
      ],
      summary: issue.title,
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(youtrackIssue),
      });

      if (response.ok) {
        const createdIssue = await response.json();
        console.log(
          `Imported: "${issue.title}" -> YouTrack ID: ${createdIssue.id}`
        );
      } else {
        const errorText = await response.text();
        console.error(
          `Failed to import: "${issue.title}". Status: ${response.status}. Error: ${errorText}`
        );
      }
    } catch (error) {
      console.error(
        `Critical error during fetch for "${issue.title}":`,
        error.message
      );
    }
  }
}

export default { importIssuesToYoutrack };
