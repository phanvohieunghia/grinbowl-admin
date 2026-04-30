'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';

export type ColumnDef<T> = {
  key: keyof T & string;
  header: string;
  width?: string | number;
  render?: (value: T[keyof T], row: T) => ReactNode;
};

type Props<T> = {
  columns: ColumnDef<T>[];
  data: T[];
  loading?: boolean;
  emptyText?: string;
};

export default function DataTable<T>({
  columns,
  data,
  loading = false,
  emptyText = 'No data',
}: Props<T>) {
  const getKey = (row: T, index: number) => {
    const r = row as Record<string, unknown>;
    return r.id !== undefined ? String(r.id) : String(index);
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.key} width={col.width} sx={{ fontWeight: 600 }}>
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={columns.length} sx={{ textAlign: 'center', py: 4 }}>
                <CircularProgress size={28} />
              </TableCell>
            </TableRow>
          ) : data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length}>
                <Typography sx={{ textAlign: 'center', color: 'text.secondary', py: 4 }}>
                  {emptyText}
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, rowIndex) => (
              <TableRow key={getKey(row, rowIndex)} hover>
                {columns.map((col) => (
                  <TableCell key={col.key}>
                    {col.render
                      ? col.render(row[col.key], row)
                      : String(row[col.key] ?? '')}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
