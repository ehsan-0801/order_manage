'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import PageHeader from '@/components/layout/PageHeader';
import OrderTable from '@/components/orders/OrderTable';
import DispatchModal from '@/components/orders/DispatchModal';
import { useOrderStore } from '@/stores/orderStore';
import { ORDER_STATUSES, ORDER_STATUS_LABELS, COURIER_SERVICES, COURIER_SERVICE_LABELS } from '@/lib/constants';
import { Plus, Search } from 'lucide-react';

export default function OrdersPage() {
  const { filters, setFilters, resetFilters, getFilteredOrders, deleteOrder } = useOrderStore();
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = getFilteredOrders();

  const handleDelete = (orderId) => {
    if (confirm('Are you sure you want to delete this order?')) {
      deleteOrder(orderId);
    }
  };

  const handleDispatch = (order) => {
    setSelectedOrder(order);
    setDispatchModalOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="Orders"
        description="Manage all your orders from one place"
        actions={
          <Link href="/orders/create">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Order
            </Button>
          </Link>
        }
      />

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, name, phone..."
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="pl-9"
            />
          </div>

          <Select
            value={filters.status}
            onValueChange={(value) => setFilters({ status: value === 'ALL' ? '' : value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.courier}
            onValueChange={(value) => setFilters({ courier: value === 'ALL' ? '' : value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by courier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Couriers</SelectItem>
              {Object.entries(COURIER_SERVICE_LABELS).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      </Card>

      {/* Orders Table */}
      <OrderTable
        orders={filteredOrders}
        onDelete={handleDelete}
        onDispatch={handleDispatch}
      />

      {/* Results count */}
      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredOrders.length} order(s)
      </div>

      <DispatchModal
        open={dispatchModalOpen}
        onOpenChange={setDispatchModalOpen}
        order={selectedOrder}
      />
    </div>
  );
}
