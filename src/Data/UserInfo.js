import { CONTACT_INFO } from './ThemeConfig.js'

export const defaultUserProfile = {
  firstName: 'Amelia Robert',
  lastName: 'Watson',
  email: 'amelia.watson@eshop.com',
  billingAddress: CONTACT_INFO.fullAddress,
  shippingAddress: CONTACT_INFO.fullAddress,
  preferredPaymentMethod: 'Credit Card',
  walletBalance: 0,
}

export const sampleOrderHistory = [
  {
    id: 'ESH-2023-0412',
    items: [
      {
        id: 'cart-1',
        title: '2019 Smart Laptop 256 GB 13 inch Pro Chip Core 1 TB HD SSD',
        price: 1659,
        qty: 1,
      },
      {
        id: 'cart-2',
        title: 'Mobile Watch A Series GPS 7/144 45 mm Red Rubber Band',
        price: 999,
        qty: 1,
      },
    ],
    subtotal: 2658,
    shippingFee: 10,
    total: 2668,
    paymentMethod: 'Credit Card',
    status: 'Delivered',
    placedAt: '2023-04-12T10:00:00.000Z',
    billing: {
      firstName: 'Amelia Robert',
      lastName: 'Watson',
      email: 'amelia.watson@eshop.com',
      address: '123 Main Street, Suite 105, Anytown USA',
    },
  },
]
