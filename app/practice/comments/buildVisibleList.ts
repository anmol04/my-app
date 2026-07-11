export function buildVisibleList(
  parent: string | "root",
  depth: number,
  graph: any,
  expanded: Set<string>,
  result: any[]
) {
  const children = graph.childrenByParent[parent] || [];

  for (const id of children) {
    result.push({ id, depth });

    if (expanded.has(id)) {
      buildVisibleList(id, depth + 1, graph, expanded, result);
    }
  }
}