'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/layout/PageHeader';
import { useCourierStore } from '@/stores/courierStore';
import { COURIER_SERVICE_LABELS } from '@/lib/constants';
import { Plus, Edit, Power } from 'lucide-react';

export default function CouriersPage() {
  const { courierAccounts, toggleAccountStatus } = useCourierStore();

  return (
    <div>
      <PageHeader
        title="Courier Accounts"
        description="Manage your courier merchant accounts"
        actions={
          <Link href="/couriers/create">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Merchant Account
            </Button>
          </Link>
        }
      />

      <Card className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Courier Service</TableHead>
              <TableHead>Account Label</TableHead>
              <TableHead>Merchant ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courierAccounts.map((account) => (
              <TableRow key={account.id}>
                <TableCell className="font-medium">
                  {COURIER_SERVICE_LABELS[account.courier]}
                </TableCell>
                <TableCell>{account.accountLabel}</TableCell>
                <TableCell className="font-mono text-sm">{account.merchantId}</TableCell>
                <TableCell>
                  <Badge variant={account.isActive ? 'default' : 'secondary'}>
                    {account.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" title="Edit">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      title={account.isActive ? 'Deactivate' : 'Activate'}
                      onClick={() => toggleAccountStatus(account.id)}
                    >
                      <Power className={`h-4 w-4 ${account.isActive ? 'text-green-600' : 'text-gray-400'}`} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
