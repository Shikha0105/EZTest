import React, { useState } from "react";
import type { TreeNode } from "./treeTypes";
import {
  findNodeWithParent,
  removeNode,
  reorderSiblings,
  insertAsChild,
  isDescendant,
} from "./treeUtils";
import { fetchChildren } from "./mockTreeApi";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import ExpandMore from "@mui/icons-material/ExpandMore";
import ExpandLess from "@mui/icons-material/ExpandLess";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

type Props = {
  node: TreeNode;
  treeData: TreeNode[];
  setTreeData: React.Dispatch<React.SetStateAction<TreeNode[]>>;
};

const rowSx = {
  display: "flex",
  alignItems: "center",
  p: 1,
  border: "1px solid #ccc",
  mb: 1,
  cursor: "grab",
  bgcolor: "#fff",
  color: "#000",
};

const TreeNodeItem: React.FC<Props> = ({
  node,
  treeData,
  setTreeData,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(node.name);

  const updateTree = () => setTreeData([...treeData]);

  const toggleExpand = async () => {
    if (!node.hasChildren) return;

    if (!node.children) {
      node.isLoading = true;
      updateTree();

      const children = await fetchChildren(node.id);

      node.children = children;
      node.isLoading = false;
      node.isExpanded = true;
      updateTree();
      return;
    }

    node.isExpanded = !node.isExpanded;
    updateTree();
  };

  const addChild = () => {
    const name = prompt("Enter node name");
    if (!name) return;

    node.children = [
      ...(node.children || []),
      { id: `${node.id}-${Date.now()}`, name },
    ];
    node.isExpanded = true;
    node.hasChildren = true;
    updateTree();
  };

  const saveEdit = () => {
    node.name = tempName.trim() || node.name;
    setIsEditing(false);
    updateTree();
  };

  const deleteNode = () => {
    if (!confirm("Delete this node?")) return;

    const { updatedTree } = removeNode(treeData, node.id);
    setTreeData(updatedTree);
  };

  const handleDrop = (draggedId: string) => {
    if (draggedId === node.id) return;

    const dragged = findNodeWithParent(treeData, draggedId);
    const target = findNodeWithParent(treeData, node.id);

    if (!dragged.node || !target.node) return;
    if (isDescendant(dragged.node, node.id)) return;

    if (dragged.parent?.id === target.parent?.id) {
      const siblings = dragged.parent
        ? dragged.parent.children!
        : treeData;

      const reordered = reorderSiblings(
        siblings,
        draggedId,
        node.id
      );

      if (dragged.parent) {
        dragged.parent.children = reordered;
        updateTree();
      } else {
        setTreeData(reordered);
      }
      return;
    }

    const { updatedTree, removedNode } = removeNode(
      treeData,
      draggedId
    );
    if (!removedNode) return;

    setTreeData(
      insertAsChild(updatedTree, node.id, removedNode)
    );
  };

  return (
    <Box ml={2}>
      <Box
        draggable
        onDragStart={(e) =>
          e.dataTransfer.setData("nodeId", node.id)
        }
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) =>
          handleDrop(e.dataTransfer.getData("nodeId"))
        }
        sx={rowSx}
      >
        <Box width={24}>
          {node.hasChildren && (
            <Box
              onClick={toggleExpand}
              sx={{ cursor: "pointer" }}
            >
              {node.isExpanded ? (
                <ExpandLess />
              ) : (
                <ExpandMore />
              )}
            </Box>
          )}
        </Box>

        {isEditing ? (
          <TextField
            size="small"
            value={tempName}
            autoFocus
            onChange={(e) =>
              setTempName(e.target.value)
            }
            onBlur={saveEdit}
            onKeyDown={(e) =>
              e.key === "Enter" && saveEdit()
            }
            sx={{ mr: 1 }}
          />
        ) : (
          <Box fontWeight="bold" mr={1}>
            {node.name}
          </Box>
        )}

        <Button size="small" onClick={addChild}>
          <AddIcon fontSize="small" />
        </Button>

        {!isEditing && (
          <Button
            size="small"
            onClick={() => setIsEditing(true)}
          >
            <EditIcon fontSize="small" />
          </Button>
        )}

        <Button size="small" onClick={deleteNode}>
          <DeleteIcon fontSize="small" color="error" />
        </Button>
      </Box>

      {node.isLoading && (
        <Box ml={4} fontStyle="italic">
          Loading...
        </Box>
      )}

      {node.isExpanded &&
        node.children?.map((child) => (
          <TreeNodeItem
            key={child.id}
            node={child}
            treeData={treeData}
            setTreeData={setTreeData}
          />
        ))}
    </Box>
  );
};

export default TreeNodeItem;