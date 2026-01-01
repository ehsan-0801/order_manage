# Frontend UI Screen Breakdown

This document defines all frontend screens required for the Order Management System (Bangladesh context), derived directly from the approved requirements analysis. The intent is to guide UI/UX design and Next.js page architecture.

---

## 1. Authentication & Entry (Assumed)

> Authentication is assumed to exist but is not designed in detail at this phase.

### 1.1 Login Page

* Email / Phone
* Password
* Login CTA
* Forgot password (future)

---

## 2. Dashboard

### Purpose

Provide a high-level operational overview immediately after login.

### Key Widgets

* Total Orders (Today / This Month)
* Pending Orders
* Delivered Orders
* Returned Orders
* Courier-wise order distribution (chart)

### UI Elements

* Date range selector
* Quick action buttons:

  * Create Order
  * View Orders

---

## 3. Orders Module

### 3.1 Orders List Page

**Purpose:** Central operational screen

**Components:**

* Search (Order ID, Phone, Customer Name)
* Filters:

  * Order Status
  * Courier Service
  * Date Range
* Orders Table:

  * Order ID
  * Customer Name
  * Phone
  * District
  * Courier
  * Status
  * COD Amount
  * Actions (View / Edit / Delete / Dispatch)

---

### 3.2 Create Order Page

**Purpose:** Manual order creation

#### Sections

**A. Customer Information**

* Customer Name
* Phone Number (Primary)
* Alternate Phone (Optional)
* District (Dropdown)
* Thana (Dropdown – dependent)
* Full Address (Textarea)

**B. Product Information**

* Product Name
* Unit Price
* Quantity
* Line Total (Auto-calculated)
* Add / Remove Product Row

**C. Order Summary**

* Subtotal
* Delivery Charge (Optional)
* COD Amount
* Payment Type (COD / Paid)

**Actions**

* Save as Draft
* Create Order

---

### 3.3 Order Details Page

**Purpose:** Single-order operational view

**Sections:**

* Order Meta (Order ID, Date, Status)
* Customer Details (Read-only with Edit option)
* Product List
* Payment Summary
* Courier Assignment
* Courier Tracking Timeline

**Actions:**

* Edit Order
* Dispatch to Courier
* Cancel Order

---

### 3.4 Edit Order Page

* Same layout as Create Order
* Pre-filled data
* Conditional restrictions (e.g., cannot edit after dispatch)

---

## 4. Courier Management Module

### 4.1 Courier Accounts List

**Purpose:** Manage merchant accounts per courier

**Table Columns:**

* Courier Name
* Account Label
* Merchant ID (Masked)
* Status
* Actions (Edit / Activate / Deactivate)

**Actions:**

* Add New Merchant Account

---

### 4.2 Add / Edit Merchant Account Page

**Fields:**

* Courier Service (Select)
* Account Label
* Merchant ID
* API Key / Secret
* Callback URL (if required)
* Status Toggle

---

## 5. Dispatch Workflow

### 5.1 Dispatch Modal / Page

**Purpose:** Send order to courier

**Steps:**

1. Select Courier Service
2. Select Merchant Account
3. Confirm Delivery Details
4. Dispatch

**Post-Dispatch:**

* Display Tracking / Consignment ID
* Lock order editing

---

## 6. Tracking & Status Module

### 6.1 Tracking Overview Page

**Purpose:** Monitor courier performance

**Filters:**

* Courier
* Date Range
* Status

**Table Columns:**

* Order ID
* Courier
* Tracking Code
* Current Status
* Last Updated

---

## 7. Reports & Analytics Module

### 7.1 Courier Reports Dashboard

**Metrics:**

* Total Orders Sent
* Delivered Percentage
* Return Rate
* Pending Deliveries

**Visuals:**

* Bar chart: Orders per courier
* Pie chart: Delivery vs Return

---

### 7.2 Detailed Courier Report Page

**Filters:**

* Courier
* Merchant Account
* Date Range

**Table Columns:**

* Order ID
* COD Amount
* Delivery Status
* Collected Amount
* Settlement Status

---

## 8. Settings Module

### 8.1 Profile Settings

* Business Name
* Contact Phone
* Default Address

### 8.2 System Preferences

* Default Courier
* Default COD Charge

---

## 9. Navigation Structure

**Primary Sidebar Navigation:**

* Dashboard
* Orders
* Couriers
* Tracking
* Reports
* Settings

---

## 10. UI Design Principles (Bangladesh Context)

* Mobile-first
* Large tap targets
* Clear Bangla-friendly labels (optional)
* Minimal data density
* Status color coding (Pending, Delivered, Returned)

---

## Output of This Phase

This screen breakdown enables:

* Wireframe design
* Component mapping
* Route planning in Next.js App Router
* State & API planning

