import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useState } from 'react';
import type { SalesRep } from '@/types';
import { formatCurrency, formatPercent, cn } from '@/lib/utils';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

const columnHelper = createColumnHelper<SalesRep>();

const columns = [
  columnHelper.display({
    id: 'rank',
    header: '#',
    cell: (info) => {
      const rank = info.row.index + 1;
      return (
        <span
          className={cn(
            'inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold',
            rank === 1 && 'bg-yellow-100 text-yellow-700',
            rank === 2 && 'bg-gray-100 text-gray-600',
            rank === 3 && 'bg-orange-100 text-orange-700',
            rank > 3 && 'bg-gray-50 text-gray-500',
          )}
        >
          {rank}
        </span>
      );
    },
  }),
  columnHelper.accessor('name', {
    header: 'Sales Rep',
    cell: (info) => {
      const rep = info.row.original;
      return (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-sm font-semibold text-primary-700">
            {rep.avatar}
          </div>
          <div>
            <p className="font-medium text-gray-900">{rep.name}</p>
            <p className="text-xs text-gray-400">{rep.email}</p>
          </div>
        </div>
      );
    },
  }),
  columnHelper.accessor('dealsClosed', {
    header: 'Deals Closed',
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor('totalRevenue', {
    header: 'Revenue',
    cell: (info) => <span className="font-medium">{formatCurrency(info.getValue())}</span>,
  }),
  columnHelper.accessor('winRate', {
    header: 'Win Rate',
    cell: (info) => <span>{formatPercent(info.getValue())}</span>,
  }),
  columnHelper.accessor('activeDeals', {
    header: 'Active Deals',
    cell: (info) => (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
        {info.getValue()}
      </span>
    ),
  }),
];

interface RepLeaderboardProps {
  data: SalesRep[];
}

export function RepLeaderboard({ data }: RepLeaderboardProps) {
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>([
    { id: 'totalRevenue', desc: true },
  ]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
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
                    header.column.getCanSort() && 'cursor-pointer select-none hover:text-gray-700',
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
  );
}
