/* eslint-disable @typescript-eslint/no-explicit-any */
export async function fetchGraphQL(query: string, variables = {}) {
  const response = await fetch("http://localhost:3030/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const json = await response.json();
  if (json.errors) {
    throw new Error(json.errors.map((err: any) => err.message).join(", "));
  }
  return json.data;
}
