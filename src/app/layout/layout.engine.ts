import dagre from "dagre";

interface CanvasElement {
  id: string;
  type: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  connections?: string[];
}

export const autoLayout = (elements: CanvasElement[]): CanvasElement[] => {
  const graph = new dagre.graphlib.Graph();

  graph.setGraph({
    rankdir: "LR",
    nodesep: 80,
    ranksep: 120,
  });

  graph.setDefaultEdgeLabel(() => ({}));

  // ADD NODES
  elements.forEach((el) => {
    graph.setNode(el.id, {
      width: el.width || 150,
      height: el.height || 80,
    });
  });

  // ADD CONNECTIONS
  elements.forEach((el) => {
    if (el.connections) {
      el.connections.forEach((targetId) => {
        graph.setEdge(el.id, targetId);
      });
    }
  });

  dagre.layout(graph);

  // RETURN UPDATED POSITIONS
  return elements.map((el) => {
    const node = graph.node(el.id);

    return {
      ...el,
      x: node.x,
      y: node.y,
    };
  });
};
