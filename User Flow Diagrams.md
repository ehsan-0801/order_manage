# User Flow Diagrams – Order Management System (Bangladesh)

This document defines the **end-to-end user flows** for a merchant using the Order Management System. These flows ensure logical navigation, reduce UX friction, and directly guide frontend routing and component behavior in Next.js.

---

## 1. Primary User Flow Overview

**Actor:** Merchant (Seller)

**Core Lifecycle:**
Login → Dashboard → Create Order → Assign Courier → Dispatch → Track → Report

---

## 2. Authentication Entry Flow (Assumed)

```
Login Page
   ↓ (Valid Credentials)
Dashboard
```

**Failure Path:**

* Invalid credentials → Inline error → Retry

---

## 3. Dashboard → Order Creation Flow

```
Dashboard
   ↓ Click "Create Order"
Create Order Page
   ↓ Fill Customer Info
   ↓ Add Product(s)
   ↓ Select Payment Type
   ↓ Save Order
Orders List Page
```

**Alternate Paths:**

* Save as Draft → Order Status = Draft
* Cancel → Return to Dashboard

---

## 4. Orders List → Order Management Flow

```
Orders List
   ↓ Select Order
Order Details Page
```

From **Order Details**, the user can:

* Edit Order
* Dispatch to Courier
* Cancel Order

---

## 5. Edit Order Flow

```
Order Details
   ↓ Edit Order
Edit Order Page
   ↓ Update Info
   ↓ Save Changes
Order Details (Updated)
```

**Restrictions:**

* If order is already dispatched → Editing disabled (read-only mode)

---

## 6. Courier Dispatch Flow (Critical Path)

```
Order Details
   ↓ Dispatch Order
Dispatch Modal/Page
   ↓ Select Courier
   ↓ Select Merchant Account
   ↓ Confirm Address & COD
   ↓ Dispatch
Courier API Response
   ↓ Success
Order Status = Shipped
Tracking ID Generated
```

**Failure Paths:**

* API Error → Show error → Retry / Change courier
* Invalid merchant account → Prompt correction

---

## 7. Tracking & Status Update Flow

```
Tracking Page
   ↓ View All Dispatched Orders
   ↓ Auto / Manual Status Sync
Courier Status Update
   ↓ Update Order Timeline
```

**Statuses Flow:**

```
Picked → In Transit → Delivered
                   ↘ Returned
                   ↘ Hold / Failed
```

---

## 8. Return / Failed Delivery Flow

```
Courier Status = Returned
   ↓ Order Flagged
Order Details
   ↓ Manual Action
Re-dispatch OR Cancel
```

---

## 9. Courier Account Management Flow

```
Couriers Page
   ↓ Add Merchant Account
Add/Edit Account Page
   ↓ Save
Courier Accounts List
```

**Edge Cases:**

* Deactivating an account → Cannot dispatch using it

---

## 10. Reports & Analytics Flow

```
Reports Dashboard
   ↓ Select Courier
   ↓ Select Date Range
View Metrics
   ↓ Drill Down
Detailed Courier Report
```

---

## 11. Error & Edge Case Flows

### 11.1 Dispatch Failure

```
Dispatch Attempt
   ↓ API Error
Error Message
   ↓ Retry OR Change Courier
```

### 11.2 Order Deletion

```
Orders List
   ↓ Delete Order
Confirmation Modal
   ↓ Confirm
Order Soft Deleted
```

---

## 12. Mobile-First Flow Considerations

* Floating "Create Order" button
* Bottom sheet modals for dispatch
* Minimal typing (dropdowns, presets)

---

## Output of This Phase

These flows will directly inform:

* Route transitions in Next.js
* Conditional UI states
* Loading, success, and error handling
* Component responsibility boundaries


