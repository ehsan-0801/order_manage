// Order Management System Constants

export const ORDER_STATUSES = {
  DRAFT: 'draft',
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  DISPATCHED: 'dispatched',
  IN_TRANSIT: 'in_transit',
  DELIVERED: 'delivered',
  RETURNED: 'returned',
  CANCELLED: 'cancelled',
  HOLD: 'hold',
  FAILED: 'failed',
};

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUSES.DRAFT]: 'Draft',
  [ORDER_STATUSES.PENDING]: 'Pending',
  [ORDER_STATUSES.CONFIRMED]: 'Confirmed',
  [ORDER_STATUSES.DISPATCHED]: 'Dispatched',
  [ORDER_STATUSES.IN_TRANSIT]: 'In Transit',
  [ORDER_STATUSES.DELIVERED]: 'Delivered',
  [ORDER_STATUSES.RETURNED]: 'Returned',
  [ORDER_STATUSES.CANCELLED]: 'Cancelled',
  [ORDER_STATUSES.HOLD]: 'On Hold',
  [ORDER_STATUSES.FAILED]: 'Failed',
};

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUSES.DRAFT]: 'bg-gray-100 text-gray-800 border-gray-300',
  [ORDER_STATUSES.PENDING]: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  [ORDER_STATUSES.CONFIRMED]: 'bg-blue-100 text-blue-800 border-blue-300',
  [ORDER_STATUSES.DISPATCHED]: 'bg-purple-100 text-purple-800 border-purple-300',
  [ORDER_STATUSES.IN_TRANSIT]: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  [ORDER_STATUSES.DELIVERED]: 'bg-green-100 text-green-800 border-green-300',
  [ORDER_STATUSES.RETURNED]: 'bg-orange-100 text-orange-800 border-orange-300',
  [ORDER_STATUSES.CANCELLED]: 'bg-red-100 text-red-800 border-red-300',
  [ORDER_STATUSES.HOLD]: 'bg-amber-100 text-amber-800 border-amber-300',
  [ORDER_STATUSES.FAILED]: 'bg-red-100 text-red-800 border-red-300',
};

export const PAYMENT_TYPES = {
  COD: 'cod',
  PAID: 'paid',
};

export const PAYMENT_TYPE_LABELS = {
  [PAYMENT_TYPES.COD]: 'Cash on Delivery',
  [PAYMENT_TYPES.PAID]: 'Paid',
};

export const COURIER_SERVICES = {
  STEADFAST: 'steadfast',
  PATHAO: 'pathao',
  REDX: 'redx',
  PAPERFLY: 'paperfly',
  ECOURIER: 'ecourier',
};

export const COURIER_SERVICE_LABELS = {
  [COURIER_SERVICES.STEADFAST]: 'Steadfast',
  [COURIER_SERVICES.PATHAO]: 'Pathao',
  [COURIER_SERVICES.REDX]: 'RedX',
  [COURIER_SERVICES.PAPERFLY]: 'Paperfly',
  [COURIER_SERVICES.ECOURIER]: 'eCourier',
};

export const DISTRICTS = [
  'Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh',
  'Comilla', 'Gazipur', 'Narayanganj', 'Bogra', 'Jessore', 'Dinajpur', 'Kushtia', 'Faridpur',
  'Tangail', 'Pabna', 'Jamalpur', 'Netrokona', 'Kishoreganj', 'Brahmanbaria', 'Chandpur',
  'Lakshmipur', 'Noakhali', 'Feni', 'Cox\'s Bazar', 'Bandarban', 'Rangamati', 'Khagrachhari',
];

export const THANAS_BY_DISTRICT = {
  'Dhaka': ['Dhanmondi', 'Gulshan', 'Mirpur', 'Uttara', 'Mohammadpur', 'Banani', 'Motijheel', 'Tejgaon', 'Badda', 'Rampura'],
  'Chittagong': ['Agrabad', 'Panchlaish', 'Halishahar', 'Kotwali', 'Pahartali', 'Bayazid', 'Chandgaon'],
  'Gazipur': ['Gazipur Sadar', 'Kaliakair', 'Kapasia', 'Sreepur', 'Tongi'],
  'Narayanganj': ['Narayanganj Sadar', 'Bandar', 'Rupganj', 'Sonargaon', 'Araihazar'],
};
