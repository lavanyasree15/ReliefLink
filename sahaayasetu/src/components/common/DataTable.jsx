import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Pagination,
  TextField,
  InputAdornment,
  MenuItem,
  Button,
} from '@mui/material';
import { Search, RotateCcw } from 'lucide-react';
import EmptyState from './EmptyState';

export function DataTable({
  columns,
  rows,
  controls,
  filterConfigs = [],
  searchPlaceholder = 'Search records...',
  emptyTitle = 'No matching records found',
  emptyDescription = 'Adjust your search terms or filter selection to view available records.',
  toolbarActions,
}) {
  const {
    searchQuery,
    setSearchQuery,
    filters,
    updateFilter,
    resetFilters,
    sortKey,
    sortDir,
    handleSort,
    page,
    setPage,
    totalPages,
    totalFiltered,
    paginatedItems,
  } = controls || {};

  const displayRows = controls ? paginatedItems : rows;
  const hasActiveControls =
    Boolean(searchQuery) ||
    Object.values(filters || {}).some((val) => val && val !== 'All');

  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
      {(controls || toolbarActions) && (
        <div className="p-4 border-b border-[#DCE5DE] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-white">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            {controls && (
              <TextField
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                sx={{ minWidth: { xs: '100%', sm: 240 } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={15} className="text-[#64748B]" />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            {filterConfigs.map((fc) => (
              <TextField
                key={fc.key}
                select
                label={fc.label}
                value={filters[fc.key] || 'All'}
                onChange={(e) => updateFilter(fc.key, e.target.value)}
                sx={{ minWidth: 148 }}
              >
                <MenuItem value="All">All {fc.label}</MenuItem>
                {fc.options.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </TextField>
            ))}

            {hasActiveControls && (
              <Button
                size="small"
                color="inherit"
                onClick={resetFilters}
                startIcon={<RotateCcw size={14} />}
                sx={{ color: '#52635B', whiteSpace: 'nowrap' }}
              >
                Reset
              </Button>
            )}
          </div>

          {toolbarActions && (
            <div className="flex items-center gap-2 shrink-0">{toolbarActions}</div>
          )}
        </div>
      )}

      {!displayRows || displayRows.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            action={
              hasActiveControls ? (
                <Button variant="outlined" size="small" onClick={resetFilters}>
                  Clear Search & Filters
                </Button>
              ) : null
            }
          />
        </div>
      ) : (
        <>
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 680 }}>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell
                      key={col.key}
                      align={col.align || 'left'}
                      sx={{ whiteSpace: 'nowrap', ...(col.headerSx || {}) }}
                    >
                      {col.sortable && controls ? (
                        <TableSortLabel
                          active={sortKey === col.key}
                          direction={sortKey === col.key ? sortDir : 'asc'}
                          onClick={() => handleSort(col.key)}
                        >
                          {col.label}
                        </TableSortLabel>
                      ) : (
                        col.label
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {displayRows.map((row, idx) => (
                  <TableRow
                    key={row.id || idx}
                    hover
                    sx={{
                      '&:last-child td': { borderBottom: 0 },
                      '&:hover': { backgroundColor: '#F7F9F7' },
                    }}
                  >
                    {columns.map((col) => (
                      <TableCell
                        key={col.key}
                        align={col.align || 'left'}
                        className={col.numeric ? 'tabular-nums' : ''}
                        sx={{ ...(col.cellSx || {}) }}
                      >
                        {col.render ? col.render(row) : row[col.key]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {controls && totalPages > 1 && (
            <div className="px-4 py-3 border-t border-[#DCE5DE] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-[#F7F9F7]/60">
              <span className="text-[12px] text-[#52635B] tabular-nums">
                Showing {displayRows.length} of {totalFiltered} records · Page {page} of {totalPages}
              </span>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, p) => setPage(p)}
                size="small"
                color="primary"
                shape="rounded"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default DataTable;
