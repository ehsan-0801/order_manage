'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/layout/PageHeader';
import StatsCard from '@/components/dashboard/StatsCard';
import CourierChart from '@/components/dashboard/CourierChart';
import { useOrderStore } from '@/stores/orderStore';
import { mockDashboardStats } from '@/lib/mockData';
import { Package, Clock, CheckCircle, XCircle, Plus, List } from 'lucide-react';

import { ORDER_STATUSES } from '@/lib/constants';

export default function DashboardPage() {
  const orders = useOrderStore((state) => state.orders);
  
  const stats = {
    total: orders.length,
    today: orders.filter((o) => o.createdAt.startsWith(new Date().toISOString().split('T')[0])).length,
    thisMonth: orders.filter((o) => o.createdAt.startsWith(new Date().toISOString().slice(0, 7))).length,
    pending: orders.filter((o) => o.status === ORDER_STATUSES.PENDING).length,
    delivered: orders.filter((o) => o.status === ORDER_STATUSES.DELIVERED).length,
    returned: orders.filter((o) => o.status === ORDER_STATUSES.RETURNED).length,
  };

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your orders."
        actions={
          <>
            <Link href="/orders/create">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Order
              </Button>
            </Link>
            <Link href="/orders">
              <Button variant="outline" className="gap-2">
                <List className="h-4 w-4" />
                View Orders
              </Button>
            </Link>
          </>
        }
      />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatsCard
          title="Total Orders"
          value={stats.total}
          icon={Package}
          trend="up"
          trendValue="+12%"
        />
        <StatsCard
          title="Pending Orders"
          value={stats.pending}
          icon={Clock}
          className="border-yellow-200 dark:border-yellow-900"
        />
        <StatsCard
          title="Delivered"
          value={stats.delivered}
          icon={CheckCircle}
          trend="up"
          trendValue="+8%"
          className="border-green-200 dark:border-green-900"
        />
        <StatsCard
          title="Returned"
          value={stats.returned}
          icon={XCircle}
          className="border-red-200 dark:border-red-900"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CourierChart data={mockDashboardStats.courierDistribution} />
        
        {/* Quick Stats Card */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">Today's Orders</h3>
            <p className="text-4xl font-bold">{stats.today}</p>
            <p className="text-sm opacity-90 mt-2">Keep up the great work!</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">This Month</h3>
            <p className="text-4xl font-bold">{stats.thisMonth}</p>
            <p className="text-sm opacity-90 mt-2">Total orders this month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
