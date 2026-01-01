'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageHeader from '@/components/layout/PageHeader';
import ProductRow from '@/components/orders/ProductRow';
import { useOrderStore } from '@/stores/orderStore';
import { DISTRICTS, THANAS_BY_DISTRICT, PAYMENT_TYPES, PAYMENT_TYPE_LABELS } from '@/lib/constants';
import { Plus, Save } from 'lucide-react';

export default function CreateOrderPage() {
  const router = useRouter();
  const { createOrder, saveDraft } = useOrderStore();

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    alternatePhone: '',
    district: '',
    thana: '',
    address: '',
    products: [{ id: 1, name: '', unitPrice: 0, quantity: 1, total: 0 }],
    deliveryCharge: 60,
    paymentType: PAYMENT_TYPES.COD,
  });

  const [availableThanas, setAvailableThanas] = useState([]);

  useEffect(() => {
    if (formData.district) {
      setAvailableThanas(THANAS_BY_DISTRICT[formData.district] || []);
      setFormData((prev) => ({ ...prev, thana: '' }));
    }
  }, [formData.district]);

  const handleProductChange = (index, updatedProduct) => {
    const newProducts = [...formData.products];
    newProducts[index] = updatedProduct;
    setFormData({ ...formData, products: newProducts });
  };

  const addProduct = () => {
    setFormData({
      ...formData,
      products: [
        ...formData.products,
        { id: Date.now(), name: '', unitPrice: 0, quantity: 1, total: 0 },
      ],
    });
  };

  const removeProduct = (index) => {
    if (formData.products.length > 1) {
      setFormData({
        ...formData,
        products: formData.products.filter((_, i) => i !== index),
      });
    }
  };

  const calculateSubtotal = () => {
    return formData.products.reduce((sum, product) => sum + product.total, 0);
  };

  const calculateCODAmount = () => {
    return calculateSubtotal() + parseFloat(formData.deliveryCharge || 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const orderData = {
      ...formData,
      subtotal: calculateSubtotal(),
      codAmount: calculateCODAmount(),
    };

    createOrder(orderData);
    router.push('/orders');
  };

  const handleSaveDraft = () => {
    saveDraft(formData);
    alert('Order saved as draft!');
  };

  return (
    <div>
      <PageHeader
        title="Create Order"
        description="Create a new order for your customer"
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="customerName">Customer Name *</Label>
                <Input
                  id="customerName"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="01XXXXXXXXX"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="alternatePhone">Alternate Phone</Label>
                <Input
                  id="alternatePhone"
                  value={formData.alternatePhone}
                  onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
                  placeholder="01XXXXXXXXX"
                />
              </div>
              <div>
                <Label htmlFor="district">District *</Label>
                <Select
                  value={formData.district}
                  onValueChange={(value) => setFormData({ ...formData, district: value })}
                  required
                >
                  <SelectTrigger id="district">
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {DISTRICTS.map((district) => (
                      <SelectItem key={district} value={district}>
                        {district}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="thana">Thana *</Label>
                <Select
                  value={formData.thana}
                  onValueChange={(value) => setFormData({ ...formData, thana: value })}
                  disabled={!formData.district}
                  required
                >
                  <SelectTrigger id="thana">
                    <SelectValue placeholder="Select thana" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableThanas.map((thana) => (
                      <SelectItem key={thana} value={thana}>
                        {thana}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="address">Full Address *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter complete delivery address"
                rows={3}
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Product Information */}
        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.products.map((product, index) => (
              <ProductRow
                key={product.id}
                product={product}
                index={index}
                onChange={handleProductChange}
                onRemove={removeProduct}
                canRemove={formData.products.length > 1}
              />
            ))}

            <Button type="button" variant="outline" onClick={addProduct} className="w-full gap-2">
              <Plus className="h-4 w-4" />
              Add Another Product
            </Button>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-medium">৳{calculateSubtotal().toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <Label htmlFor="deliveryCharge">Delivery Charge:</Label>
                <Input
                  id="deliveryCharge"
                  type="number"
                  value={formData.deliveryCharge}
                  onChange={(e) => setFormData({ ...formData, deliveryCharge: e.target.value })}
                  className="w-32 text-right"
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total COD Amount:</span>
                <span className="text-primary">৳{calculateCODAmount().toFixed(2)}</span>
              </div>
            </div>

            <div>
              <Label htmlFor="paymentType">Payment Type</Label>
              <Select
                value={formData.paymentType}
                onValueChange={(value) => setFormData({ ...formData, paymentType: value })}
              >
                <SelectTrigger id="paymentType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PAYMENT_TYPE_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={handleSaveDraft} className="gap-2">
            <Save className="h-4 w-4" />
            Save as Draft
          </Button>
          <Button type="submit" className="gap-2">
            Create Order
          </Button>
        </div>
      </form>
    </div>
  );
}
