'use client';

import { useState } from 'react';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/layout/PageHeader';
import { useOrderStore } from '@/stores/orderStore';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, COURIER_SERVICE_LABELS, PAYMENT_TYPE_LABELS } from '@/lib/constants';
import DispatchModal from '@/components/orders/DispatchModal';
import { Edit, Send, XCircle, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { getOrderById } = useOrderStore();
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);
  
  const order = getOrderById(params.orderId);

  if (!order) {
    return (
      <div>
        <PageHeader title="Order Not Found" />
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">The order you're looking for doesn't exist.</p>
            <Link href="/orders">
              <Button className="mt-4">Back to Orders</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const canEdit = !order.courier; // Can't edit if already dispatched

  return (
    <div>
      <PageHeader
        title={`Order ${order.id}`}
        description="View and manage order details"
        actions={
          <div className="flex gap-2">
            <Link href="/orders">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
            {canEdit && (
              <Link href={`/orders/${order.id}/edit`}>
                <Button variant="outline" className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit Order
                </Button>
              </Link>
            )}
            {!order.courier && (
              <Button className="gap-2" onClick={() => setDispatchModalOpen(true)}>
                <Send className="h-4 w-4" />
                Dispatch to Courier
              </Button>
            )}
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-3">
        {/* Order Meta */}
        <Card className="md:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Order Information</CardTitle>
              <Badge className={cn('border', ORDER_STATUS_COLORS[order.status])}>
                {ORDER_STATUS_LABELS[order.status]}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Order ID</p>
                <p className="font-medium">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Created At</p>
                <p className="font-medium">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="font-medium">{new Date(order.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Details */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Customer Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Customer Name</p>
                <p className="font-medium">{order.customerName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone Number</p>
                <p className="font-medium">{order.phone}</p>
              </div>
            </div>
            {order.alternatePhone && (
              <div>
                <p className="text-sm text-muted-foreground">Alternate Phone</p>
                <p className="font-medium">{order.alternatePhone}</p>
              </div>
            )}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">District</p>
                <p className="font-medium">{order.district}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Thana</p>
                <p className="font-medium">{order.thana}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Full Address</p>
              <p className="font-medium">{order.address}</p>
            </div>
          </CardContent>
        </Card>

        {/* Payment Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="font-medium">৳{order.subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery Charge:</span>
              <span className="font-medium">৳{order.deliveryCharge}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t">
              <span>Total Amount:</span>
              <span className="text-primary">৳{order.codAmount}</span>
            </div>
            <div className="pt-2">
              <p className="text-sm text-muted-foreground">Payment Type</p>
              <p className="font-medium">{PAYMENT_TYPE_LABELS[order.paymentType]}</p>
            </div>
          </CardContent>
        </Card>

        {/* Product List */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {order.products.map((product, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ৳{product.unitPrice} × {product.quantity}
                    </p>
                  </div>
                  <p className="font-bold">৳{product.total}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Courier Assignment */}
        {order.courier && (
          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>Courier Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Courier Service</p>
                  <p className="font-medium">{COURIER_SERVICE_LABELS[order.courier]}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tracking ID</p>
                  <p className="font-medium font-mono">{order.trackingId}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <DispatchModal
        open={dispatchModalOpen}
        onOpenChange={setDispatchModalOpen}
        order={order}
      />
    </div>
  );
}
