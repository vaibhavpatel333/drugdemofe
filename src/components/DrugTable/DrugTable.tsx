import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import type { DrugTableRow, TableColumn } from '../../types/drug';

interface DrugTableProps {
  rows: DrugTableRow[];
  columns: TableColumn[];
  onCompanyClick: (company: string) => void;
}

export const DrugTable = ({ rows, columns, onCompanyClick }: DrugTableProps) => {
  return (
    <TableContainer
      component={Paper}
      sx={{
        maxHeight: { xs: '70vh', md: '80vh' },
        overflowX: 'auto',
        '&::-webkit-scrollbar': {
          height: '8px',
          width: '8px',
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: '#f1f1f1',
          borderRadius: '4px',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#888',
          borderRadius: '4px',
          '&:hover': {
            backgroundColor: '#555',
          },
        },
      }}
    >
      <Table
        sx={{
          minWidth: 650,
          '& .MuiTableCell-root': {
            fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' },
            padding: { xs: '8px 12px', sm: '12px 16px' },
          },
        }}
        aria-label="drug information table"
        stickyHeader
      >
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                sx={{
                  fontWeight: 600,
                  backgroundColor: '#f8f9fa',
                  color: 'text.primary',
                  borderBottom: '2px solid',
                  borderColor: 'divider',
                  position: 'sticky',
                  top: 0,
                  zIndex: 10,
                }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              sx={{
                '&:nth-of-type(even)': {
                  backgroundColor: 'rgba(0, 0, 0, 0.02)',
                },
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  transition: 'background-color 0.2s ease',
                },
                '&:last-child td': {
                  borderBottom: 'none',
                },
              }}
            >
              {columns.map((column) => {
                const cellValue = row[column.field];
                const isCompany = column.field === 'company';
                const isId = column.field === 'id';
                return (
                  <TableCell
                    key={column.id}
                    sx={{
                      ...(isId && {
                        fontWeight: 500,
                        color: 'text.secondary',
                      }),
                      ...(isCompany && {
                        cursor: 'pointer',
                        color: 'primary.main',
                        fontWeight: 500,
                        '&:hover': {
                          textDecoration: 'underline',
                          color: 'primary.dark',
                        },
                      }),
                    }}
                    {...(isCompany && {
                      onClick: () => onCompanyClick(row.company),
                      title: 'Click to filter by this company',
                    })}
                  >
                    {typeof cellValue === 'string' || typeof cellValue === 'number'
                      ? cellValue
                      : String(cellValue)}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

