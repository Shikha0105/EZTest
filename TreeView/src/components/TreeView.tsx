import { useState } from "react";
import TreeNodeItem from "./TreeNodeItem";
import type { TreeNode } from "./treeTypes";

const initialTree: TreeNode[] = [
  {
    id: "1",
    name: "A",
    hasChildren: true,
    isExpanded: false,
  },
];

const TreeView = () => {
  const [treeData, setTreeData] =
    useState<TreeNode[]>(initialTree);

  return (
    <>
      {treeData.map((node) => (
        <TreeNodeItem
          key={node.id}
          node={node}
          treeData={treeData}
          setTreeData={setTreeData}
        />
      ))}
    </>
  );
};

export default TreeView;