// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import Home from "./Home";
// // import Products from "./Products";
// // import Cart from "./Cart";

// // function App() {

// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/products" element={<Products />} />
// //         <Route path="/cart" element={<Cart />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );

// // }

// // export default App;


// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import { CartProvider } from './context/CartContext';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import Products from './pages/Products';
// import ProductDetail from './pages/ProductDetail';
// import Cart from './pages/Cart';
// import Checkout from './pages/Checkout';
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import Orders from './pages/Orders';
// import SellerDashboard from './pages/SellerDashboard';
// import ProtectedRoute from './components/ProtectedRoute';

// function App() {
//   return (
//     <AuthProvider>
//       <CartProvider>
//         <BrowserRouter>
//           <Navbar />
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/products" element={<Products />} />
//             <Route path="/products/:id" element={<ProductDetail />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/signup" element={<Signup />} />
//             <Route path="/checkout" element={
//               <ProtectedRoute><Checkout /></ProtectedRoute>
//             } />
//             <Route path="/orders" element={
//               <ProtectedRoute><Orders /></ProtectedRoute>
//             } />
//             <Route path="/seller" element={
//               <ProtectedRoute role="seller"><SellerDashboard /></ProtectedRoute>
//             } />
//           </Routes>
//         </BrowserRouter>
//       </CartProvider>
//     </AuthProvider>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap-icons/font/bootstrap-icons.css';

import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Profile from './pages/Profile';

const AppContent: React.FC = () => {
  const { getTotalItems } = useCart();
  const [, setSearchQuery] = React.useState<string>('');

  const handleSearch = (query: string): void => {
    setSearchQuery(query);
  };

  return (
    <BrowserRouter>
      <Navbar cartCount={getTotalItems()} onSearch={handleSearch} />
      <main style={{ minHeight: '70vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;