"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useTableStore } from "@/store/useTableStore";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import React, { useRef } from "react";

export type DatatableSchema = {
  id: string;
  name: string;
  age: number;
  isChecked: boolean;
};

export default function Table() {
  const { rows, updateRow, updateTable } = useTableStore();
  const reference = useRef<DatatableSchema[]>(rows);

  const columns: ColumnDef<DatatableSchema>[] = [
    {
      id: "select",
      header: "Select",
      cell: ({ row }) => {
        const rowId = row.original.id;
        const index = reference.current.findIndex((row) => row.id === rowId);
        return (
          <Checkbox
            checked={reference.current[index].isChecked}
            onCheckedChange={(isChecked: boolean) => {
              reference.current[index].isChecked = isChecked;
              updateRow(reference.current[index]);
            }}
          />
        );
      },
    },
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => {
        const rowId = row.original.id;
        const index = reference.current.findIndex((row) => row.id === rowId);
        return (
          <Input
            disabled={!reference.current[index].isChecked}
            onChange={(e) => {
              reference.current[index].name = e.target.value;
            }}
            defaultValue={row.original.name}
          />
        );
      },
    },
    {
      accessorKey: "age",
      header: "Edad",
      cell: ({ row }) => {
        const rowId = row.original.id;
        const index = reference.current.findIndex((row) => row.id === rowId);
        return (
          <Input
            disabled={!reference.current[index].isChecked}
            onChange={(e) => {
              reference.current[index].age = Number(e.target.value);
            }}
            defaultValue={row.original.age}
          />
        );
      },
    },
  ];

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleSubmit = () => {
    updateTable(reference.current);
  };

  return (
    <>
      <table className="w-full border">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="border px-2 py-1">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border px-2 py-1">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Button onClick={handleSubmit}>SUBMIT FORM</Button>
    </>
  );
}
