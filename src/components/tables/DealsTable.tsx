import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useState } from 'react';
import type { Deal, DealStage } from '@/types';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { useReps } from '@/hooks/useTeam';

const stageColors: Record<DealStage, { bg: string; text: string }> = {
  prospecting: { bg: 'bg-gray-100', text: 'text-gray-700' },
  qualification: { bg: 'bg-blue-100', text: 'text-blue-700' },
  proposal: { bg: 'bg-purple-100', text: 'text-purple-700' },
  negotiation: { bg: 'bg-amber-100', text: 'text-amber-700' },
  'closed-won': { bg: 'bg-green-100', text: 'text-green-700' },
  'closed-lost': { bg: 'bg-red-100', text: 'text-red-700' },
};

const stageLabels: Record<DealStage, string> = {
  prospecting: 'Prospecting',
  qualification: 'Qualification',
  proposal: 'Proposal',
  negotiation: 'Negotiation',
  'closed-won': 'Closed Won',
  'closed-lost': 'Closed Lost',
};

const columnHelper = createColumnHelper<Deal>();

const columns = [
  columnHelper.accessor('name', {
    header: 'Deal',
    cell: (info) => <span className="font-medium text-gray-900">{info.getValue()}</span>,
  }),
  columnHelper.accessor('company', {
    header: 'Company',
    cell: (info) => <span className="text-gray-600">{info.getValue()}</span>,
  }),
  columnHelper.accessor('value', {
    header: 'Value',
    cell: (info) => <span className="font-medium">{formatCurrency(info.getValue())}</span>,
  }),
  columnHelper.accessor('stage', {
    header: 'Stage',
    cell: (info) => {
      const stage = info.getValue();
      const colors = stageColors[stage];
      return (
        <span
          className={cn(
            'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium',
            colors.bg,
            colors.text,
          )}
        >
          {stageLabels[stage]}
        </span>
      );
    },
    filterFn: 'equals',
  }),
  columnHelper.accessor('repName', {
    header: 'Rep',
    cell: (info) => <span className="text-gray-600">{info.getValue()}</span>,
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      return row.original.repId === filterValue;
    },
  }),
  columnHelper.accessor('closeDate', {
    header: 'Close Date',
    cell: (info) => <span className="text-gray-500">{formatDate(info.getValue())}</span>,
  }),
];

interface DealsTableProps {
  data: Deal[];
}

export function DealsTable({ data }: DealsTableProps) {
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>([]);
  const [stageFilter, setStageFilter] = useState('');
  const [repFilter, setRepFilter] = useState('');
  const { data: reps } = useReps();

  const columnFilters = [
    { id: 'stage', value: stageFilter },
    { id: 'repName', value: repFilter },
  ].filter((f) => f.value);

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Stages</option>
          {Object.entries(stageLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={repFilter}
          onChange={(e) => setRepFilter(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Reps</option>
          {reps?.map((rep) => (
            <option key={rep.id} value={rep.id}>
              {rep.name}
            </option>
          ))}
        </select>

        <span className="text-sm text-gray-400 ml-auto">
          {table.getFilteredRowModel().rows.length} deals
        </span>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-gray-100">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      'px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider',
                      header.column.getCanSort() &&
                        'cursor-pointer select-none hover:text-gray-700',
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <>
                          {header.column.getIsSorted() === 'asc' ? (
                            <ArrowUp className="w-3 h-3" />
                          ) : header.column.getIsSorted() === 'desc' ? (
                            <ArrowDown className="w-3 h-3" />
                          ) : (
                            <ArrowUpDown className="w-3 h-3 opacity-40" />
                          )}
                        </>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-50">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-6 py-4 text-sm text-gray-700">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
