'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';

export default function ProductRow({ product, index, onChange, onRemove, canRemove }) {
  const handleChange = (field, value) => {
    const updatedProduct = { ...product, [field]: value };
    
    // Auto-calculate total
    if (field === 'unitPrice' || field === 'quantity') {
      const unitPrice = parseFloat(field === 'unitPrice' ? value : product.unitPrice) || 0;
      const quantity = parseInt(field === 'quantity' ? value : product.quantity) || 0;
      updatedProduct.total = unitPrice * quantity;
    }
    
    onChange(index, updatedProduct);
  };

  return (
    <div className="grid grid-cols-12 gap-3 items-end p-4 bg-muted/30 rounded-lg">
      <div className="col-span-12 md:col-span-5">
        <Label htmlFor={`product-name-${index}`}>Product Name</Label>
        <Input
          id={`product-name-${index}`}
          value={product.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Enter product name"
          required
        />
      </div>
      
      <div className="col-span-6 md:col-span-2">
        <Label htmlFor={`unit-price-${index}`}>Unit Price</Label>
        <Input
          id={`unit-price-${index}`}
          type="number"
          value={product.unitPrice}
          onChange={(e) => handleChange('unitPrice', e.target.value)}
          placeholder="0"
          min="0"
          step="0.01"
          required
        />
      </div>
      
      <div className="col-span-6 md:col-span-2">
        <Label htmlFor={`quantity-${index}`}>Quantity</Label>
        <Input
          id={`quantity-${index}`}
          type="number"
          value={product.quantity}
          onChange={(e) => handleChange('quantity', e.target.value)}
          placeholder="0"
          min="1"
          required
        />
      </div>
      
      <div className="col-span-10 md:col-span-2">
        <Label>Total</Label>
        <div className="h-10 px-3 flex items-center bg-background border rounded-md font-medium">
          ৳{product.total.toFixed(2)}
        </div>
      </div>
      
      <div className="col-span-2 md:col-span-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onRemove(index)}
          disabled={!canRemove}
          className="text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
