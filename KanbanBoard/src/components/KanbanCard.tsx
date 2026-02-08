import React, { useState } from "react";
import type { CardType } from "./types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

type Props = {
  card: CardType;
  columnId: string;
  deleteCard: (columnId: string, cardId: string) => void;
  editCard: (
    columnId: string,
    cardId: string,
    title: string
  ) => void;
};

const KanbanCard: React.FC<Props> = ({
  card,
  columnId,
  deleteCard,
  editCard,
}) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  const saveEdit = () => {
    editCard(columnId, card.id, title);
    setEditing(false);
  };

  return (
    <Box
      className="card"
      draggable
      onDragStart={(e) =>
        e.dataTransfer.setData(
          "text",
          JSON.stringify({
            cardId: card.id,
            columnId,
          })
        )
      }
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      {editing ? (
        <TextField
          size="small"
          value={title}
          autoFocus
          onChange={(e) => setTitle(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
          }}
          sx={{ flexGrow: 1 }}
        />
      ) : (
        <Box sx={{ flexGrow: 1, color: "#000" }}>
          {card.title}
        </Box>
      )}

      {!editing && (
        <Button size="small" onClick={() => setEditing(true)}>
          <EditIcon fontSize="small" />
        </Button>
      )}

      <Button
        size="small"
        onClick={() => deleteCard(columnId, card.id)}
      >
        <DeleteIcon fontSize="small" color="error" />
      </Button>
    </Box>
  );
};

export default KanbanCard;