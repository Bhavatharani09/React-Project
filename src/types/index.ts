// import 'bootstrap/dist/css/bootstrap.min.css';

// export interface Product {
//   id: number;
//   name: string;
//   price: number;
//   originalPrice: number;
//   category: string;
//   image: string;
//   rating: number;
//   reviews: number;
//   seller: string;
//   stock: number;
// }

// export interface User {
//   id: number;
//   name: string;
//   email: string;
//   password: string;
//   role: 'buyer' | 'seller';
// }

// export interface CartItem {
//   product: Product;
//   quantity: number;
// }

// export interface Order {
//   id: number;
//   userId: number;
//   items: CartItem[];
//   total: number;
//   address: string;
//   status: 'placed' | 'shipped' | 'delivered';
//   date: string;
// }
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  discount: number;
  description: string;
  seller: string;
  freeDelivery: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  icon: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export interface NavbarProps {
  cartCount: number;
  onSearch: (query: string) => void;
}

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export interface CategoryCardProps {
  category: Category;
  onClick: (categoryName: string) => void;
}

export interface CartItemProps {
  item: CartItem;
  onRemove: (productId: number) => void;
  onQuantityChange: (productId: number, quantity: number) => void;
}

export interface BannerProps {
  title: string;
  subtitle: string;
  buttonText: string;
  bgColor: string;
}