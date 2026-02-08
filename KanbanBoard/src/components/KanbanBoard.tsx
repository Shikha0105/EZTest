import React, { useState } from "react";
import type { ColumnType } from "./types";
import { initialData } from "./data";
import KanbanColumn from "./KanbanColumn";
import "./Kanban.css";
import Box from "@mui/material/Box";

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<ColumnType[]>(initialData);

  const moveCard = (
    cardId: string,
    fromColumnId: string,
    toColumnId: string
  ) => {
    if (fromColumnId === toColumnId) return;

    setColumns((prev) =>
      prev.map((col) => {
        if (col.id === fromColumnId) {
          return {
            ...col,
            cards: col.cards.filter((c) => c.id !== cardId),
          };
        }

        if (col.id === toColumnId) {
          const card = prev
            .find((c) => c.id === fromColumnId)!
            .cards.find((c) => c.id === cardId)!;

          return {
            ...col,
            cards: [...col.cards, card],
          };
        }

        return col;
      })
    );
  };

  const addCard = (columnId: string) => {
    const title = prompt("Enter card title");
    if (!title) return;

    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: [
                ...col.cards,
                { id: Date.now().toString(), title },
              ],
            }
          : col
      )
    );
  };

  const deleteCard = (columnId: string, cardId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.filter((c) => c.id !== cardId),
            }
          : col
      )
    );
  };

  const editCard = (
    columnId: string,
    cardId: string,
    title: string
  ) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map((c) =>
                c.id === cardId ? { ...c, title } : c
              ),
            }
          : col
      )
    );
  };

  return (
    <Box className="board">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          column={column}
          moveCard={moveCard}
          addCard={addCard}
          deleteCard={deleteCard}
          editCard={editCard}
        />
      ))}
    </Box>
  );
};

export default KanbanBoard;