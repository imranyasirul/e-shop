export const currencyOptions = ['USD', 'EUR', 'BDT']
export const languageOptions = ['English', 'Bangla']

export const categoryDropdownItems = [
  { label: 'Phone', to: '/products?category=Phone' },
  { label: 'Audio', to: '/products?category=Audio' },
  { label: 'Laptop', to: '/products?category=Laptop' },
  { label: 'Camera', to: '/products?category=Camera' },
  { label: 'Television', to: '/products?category=Television' },
]

export const mainNavigationLinks = [
  { label: 'Products', to: '/products', dropdown: true },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Home v2', to: '/home-v2' },
]

export const promoNavigationLinks = [
  { label: 'LIMITED SALE', to: '/products?filter=sale', tag: true },
  { label: 'Best Seller', to: '/products?filter=bestseller' },
  { label: 'New Arrival', to: '/products?filter=new' },
]

export const footerLinkGroups = [
  {
    title: 'Links',
    links: [
      ['Products List', '/products'],
      ['Order Tracking', '/account'],
      ['Products Guide', '/blog'],
      ['Shopping Cart', '/cart'],
      ['Tech Blog', '/blog'],
    ],
  },
  {
    title: 'Supports',
    links: [
      ['About Us', '/contact'],
      ['Privacy Policy', '/contact'],
      ['Return Policy', '/contact'],
      ['Help Centre', '/contact'],
      ['Store Locations', '/contact'],
      ['Careers', '/contact'],
    ],
  },
  {
    title: 'Categories',
    links: [
      ['Computers & Tablets', '/products?category=Tablet'],
      ['Mobile Phones & Accessories', '/products?category=Phone'],
      ['TV & Home Theater', '/products?category=Television'],
      ['Audio & Headphones', '/products?category=Audio'],
      ['Cameras & Camcorders', '/products?category=Camera'],
      ['Gaming Equipment', '/products'],
      ['Home Appliances', '/products'],
    ],
  },
]

export const brandNames = ['SAMSUNG', 'OpenAI', 'amazon', 'Tencent 腾讯', 'Spotify']
