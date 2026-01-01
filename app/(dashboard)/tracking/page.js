'use client';

import { useState } from 'react';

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
import { mockTrackingData } from '@/lib/mockData';
import { COURIER_SERVICE_LABELS, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function TrackingPage() {
  const [selectedTrackingId, setSelectedTrackingId] = useState(
    mockTrackingData.length > 0 ? mockTrackingData[0].orderId : null
  );

  const selectedTracking = mockTrackingData.find((t) => t.orderId === selectedTrackingId);
  return (
    <div>
      <PageHeader
        title="Tracking"
        description="Monitor courier performance and order tracking"
      />

      <Card className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Courier</TableHead>
              <TableHead>Tracking Code</TableHead>
              <TableHead>Current Status</TableHead>
              <TableHead>Last Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTrackingData.map((tracking) => (
              <TableRow
                key={tracking.orderId}
                className={cn(
                  'cursor-pointer transition-colors hover:bg-muted/50',
                  selectedTrackingId === tracking.orderId && 'bg-muted'
                )}
                onClick={() => setSelectedTrackingId(tracking.orderId)}
              >
                <TableCell className="font-medium">{tracking.orderId}</TableCell>
                <TableCell>{COURIER_SERVICE_LABELS[tracking.courier]}</TableCell>
                <TableCell className="font-mono text-sm">{tracking.trackingId}</TableCell>
                <TableCell>
                  <Badge className={cn('border', ORDER_STATUS_COLORS[tracking.currentStatus])}>
                    {ORDER_STATUS_LABELS[tracking.currentStatus]}
                  </Badge>
                </TableCell>
                <TableCell>{new Date(tracking.lastUpdated).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Timeline for selected tracking */}
      {selectedTracking && (
        <Card className="mt-6 p-6">
          <h3 className="font-semibold mb-4">Tracking Timeline - {selectedTracking.orderId}</h3>
          <div className="space-y-4">
            {selectedTracking.timeline.map((event, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-primary"></div>
                  {index < selectedTracking.timeline.length - 1 && (
                    <div className="h-full w-0.5 bg-border my-1"></div>
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className="font-medium">{event.status}</p>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(event.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
