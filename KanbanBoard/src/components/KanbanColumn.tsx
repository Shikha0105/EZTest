import React from "react";
import type { ColumnType } from "./types";
import KanbanCard from "./KanbanCard";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

type Props = {
  column: ColumnType;
  moveCard: (cardId: string, from: string, to: string) => void;
  addCard: (columnId: string) => void;
  deleteCard: (columnId: string, cardId: string) => void;
  editCard: (
    columnId: string,
    cardId: string,
    title: string
  ) => void;
};

const KanbanColumn: React.FC<Props> = ({
  column,
  moveCard,
  addCard,
  deleteCard,
  editCard,
}) => {
  return (
    <Box
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.stopPropagation();
        const data = JSON.parse(
          e.dataTransfer.getData("text")
        );
        moveCard(data.cardId, data.columnId, column.id);
      }}
    >
      <Box className="column-header">
        <h3>{column.title}</h3>
      </Box>

      <Button
        size="small"
        variant="contained"
        onClick={() => addCard(column.id)}
        sx={{ mb: 0.5, backgroundColor: "#f18080" }}
      >
        + Add Card
      </Button>

      {column.cards.map((card) => (
        <KanbanCard
          key={card.id}
          card={card}
          columnId={column.id}
          deleteCard={deleteCard}
          editCard={editCard}
        />
      ))}
    </Box>
  );
};

export default KanbanColumn;