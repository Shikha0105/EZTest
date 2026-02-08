import type { TreeNode } from "./treeTypes";

export const findNodeWithParent = (
  tree: TreeNode[],
  id: string,
  parent: TreeNode | null = null
): { node?: TreeNode; parent?: TreeNode | null } => {
  for (const node of tree) {
    if (node.id === id) {
      return { node, parent };
    }
    if (node.children) {
      const res = findNodeWithParent(node.children, id, node);
      if (res.node) return res;
    }
  }
  return {};
};

export const removeNode = (
  tree: TreeNode[],
  id: string
): { updatedTree: TreeNode[]; removedNode?: TreeNode } => {
  let removedNode: TreeNode | undefined;

  const walk = (nodes: TreeNode[]): TreeNode[] =>
    nodes.filter((node) => {
      if (node.id === id) {
        removedNode = node;
        return false;
      }
      if (node.children) {
        node.children = walk(node.children);
      }
      return true;
    });

  return { updatedTree: walk([...tree]), removedNode };
};

export const reorderSiblings = (
  siblings: TreeNode[],
  draggedId: string,
  targetId: string
): TreeNode[] => {
  const from = siblings.findIndex((n) => n.id === draggedId);
  const to = siblings.findIndex((n) => n.id === targetId);
  if (from === -1 || to === -1) return siblings;

  const updated = [...siblings];
  const [dragged] = updated.splice(from, 1);
  updated.splice(to, 0, dragged);

  return updated;
};

export const insertAsChild = (
  tree: TreeNode[],
  targetId: string,
  nodeToInsert: TreeNode
): TreeNode[] => {
  const walk = (nodes: TreeNode[]): TreeNode[] =>
    nodes.map((node) => {
      if (node.id === targetId) {
        node.children = [...(node.children || []), nodeToInsert];
        node.isExpanded = true;
      } else if (node.children) {
        node.children = walk(node.children);
      }
      return node;
    });

  return walk([...tree]);
};

export const isDescendant = (
  parent: TreeNode,
  targetId: string
): boolean => {
  if (!parent.children) return false;

  for (const child of parent.children) {
    if (child.id === targetId) return true;
    if (isDescendant(child, targetId)) return true;
  }
  return false;
};