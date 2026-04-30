'use client';

import { Chip, Typography } from '@mui/material';
import DataTable, { ColumnDef } from '@/components/common/DataTable';
import { useUsers } from '@/services/users/users.hook';
import type { User } from '@/services/users/users.type';

const columns: ColumnDef<User>[] = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  {
    key: 'role',
    header: 'Role',
    width: 120,
    render: (value) => (
      <Chip
        label={value === 'admin' ? 'Admin' : 'User'}
        color={value === 'admin' ? 'primary' : 'default'}
        size="small"
      />
    ),
  },
  {
    key: 'is_verified',
    header: 'Verified',
    width: 140,
    render: (value) => (
      <Chip
        label={value ? 'Verified' : 'Unverified'}
        color={value ? 'success' : 'warning'}
        size="small"
      />
    ),
  },
  {
    key: 'created_at',
    header: 'Created At',
    width: 160,
    render: (value) =>
      new Date(String(value)).toLocaleDateString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
  },
];

export default function UsersPage() {
  const { data, isLoading } = useUsers();

  return (
    <>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Users
      </Typography>
      <DataTable<User>
        columns={columns}
        data={data ?? []}
        loading={isLoading}
        emptyText="No users found"
      />
    </>
  );
}
