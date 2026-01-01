'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageHeader from '@/components/layout/PageHeader';
import { useCourierStore } from '@/stores/courierStore';
import { COURIER_SERVICES, COURIER_SERVICE_LABELS } from '@/lib/constants';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function CreateCourierAccountPage() {
  const router = useRouter();
  const { createAccount } = useCourierStore();

  const [formData, setFormData] = useState({
    courier: '',
    accountLabel: '',
    merchantId: '',
    apiKey: '',
    apiSecret: '',
    callbackUrl: '',
    isActive: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createAccount(formData);
    router.push('/couriers');
  };

  return (
    <div>
      <PageHeader
        title="Add Merchant Account"
        description="Configure a new courier merchant account"
        actions={
          <Link href="/couriers">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        }
      />

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="courier">Courier Service *</Label>
                <Select
                  value={formData.courier}
                  onValueChange={(value) => setFormData({ ...formData, courier: value })}
                  required
                >
                  <SelectTrigger id="courier">
                    <SelectValue placeholder="Select courier" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(COURIER_SERVICE_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="accountLabel">Account Label *</Label>
                <Input
                  id="accountLabel"
                  value={formData.accountLabel}
                  onChange={(e) => setFormData({ ...formData, accountLabel: e.target.value })}
                  placeholder="e.g., Main Account"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="merchantId">Merchant ID *</Label>
              <Input
                id="merchantId"
                value={formData.merchantId}
                onChange={(e) => setFormData({ ...formData, merchantId: e.target.value })}
                placeholder="Enter merchant ID"
                required
              />
            </div>

            <div>
              <Label htmlFor="apiKey">API Key *</Label>
              <Input
                id="apiKey"
                type="password"
                value={formData.apiKey}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                placeholder="Enter API key"
                required
              />
            </div>

            <div>
              <Label htmlFor="apiSecret">API Secret *</Label>
              <Input
                id="apiSecret"
                type="password"
                value={formData.apiSecret}
                onChange={(e) => setFormData({ ...formData, apiSecret: e.target.value })}
                placeholder="Enter API secret"
                required
              />
            </div>

            <div>
              <Label htmlFor="callbackUrl">Callback URL</Label>
              <Input
                id="callbackUrl"
                type="url"
                value={formData.callbackUrl}
                onChange={(e) => setFormData({ ...formData, callbackUrl: e.target.value })}
                placeholder="https://example.com/webhook"
              />
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex justify-end">
          <Button type="submit" className="gap-2">
            <Save className="h-4 w-4" />
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
}
