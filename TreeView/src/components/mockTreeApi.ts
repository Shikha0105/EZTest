import type { TreeNode } from "./treeTypes";

const mockDb: Record<string, TreeNode[]> = {
  "1": [
    { id: "2", name: "B", hasChildren: true },
    { id: "7", name: "B" },
  ],
  "2": [
    { id: "3", name: "C", hasChildren: true },
    { id: "5", name: "C" },
    { id: "6", name: "C" },
  ],
  "3": [
    { id: "4", name: "D" },
  ],
};

export const fetchChildren = (parentId: string): Promise<TreeNode[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDb[parentId] || []);
    }, 1000);
  });