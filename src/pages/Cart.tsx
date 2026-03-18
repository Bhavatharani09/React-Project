// import { Container, Table, Button, Badge } from 'react-bootstrap';
// import { useCart } from '../context/CartContext';
// import { useNavigate } from 'react-router-dom';

// const Cart = () => {
//   const { cart, removeFromCart, updateQty, total } = useCart();
//   const navigate = useNavigate();

//   if (cart.length === 0) return (
//     <Container className="text-center py-5">
//       <i className="bi bi-cart-x" style={{ fontSize: '4rem', color: '#ccc' }}></i>
//       <h5 className="mt-3 text-muted">Cart காலியா இருக்கு!</h5>
//       <Button variant="danger" onClick={() => navigate('/products')}>Shop Now</Button>
//     </Container>
//   );

//   return (
//     <Container className="py-4">
//       <h4 className="mb-4"><i className="bi bi-cart3 me-2"></i>Your Cart ({cart.length} items)</h4>
//       <Table responsive bordered hover>
//         <thead className="table-danger">
//           <tr>
//             <th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Remove</th>
//           </tr>
//         </thead>
//         <tbody>
//           {cart.map(({ product, quantity }) => (
//             <tr key={product.id}>
//               <td>{product.name}</td>
//               <td>₹{product.price}</td>
//               <td>
//                 <div className="d-flex align-items-center gap-2">
//                   <Button size="sm" variant="outline-secondary" onClick={() => quantity > 1 && updateQty(product.id, quantity - 1)}>-</Button>
//                   <span>{quantity}</span>
//                   <Button size="sm" variant="outline-secondary" onClick={() => updateQty(product.id, quantity + 1)}>+</Button>
//                 </div>
//               </td>
//               <td>₹{product.price * quantity}</td>
//               <td>
//                 <Button size="sm" variant="outline-danger" onClick={() => removeFromCart(product.id)}>
//                   <i className="bi bi-trash"></i>
//                 </Button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </Table>
//       <div className="text-end">
//         <h5>Total: <Badge bg="danger">₹{total}</Badge></h5>
//         <Button variant="danger" size="lg" onClick={() => navigate('/checkout')}>
//           <i className="bi bi-credit-card me-2"></i>Proceed to Checkout
//         </Button>
//       </div>
//     </Container>
//   );
// };

// export default Cart;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import CartItemComponent from '../components/CartItem';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = (): void => {
    alert('Order placed successfully! 🎉');
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container text-center py-5">
        <i className="bi bi-cart-x display-1 text-muted"></i>
        <h4 className="mt-3">Your cart is empty</h4>
        <p className="text-muted">Add some products to get started!</p>
        <button
          className="btn btn-lg text-white mt-2"
          style={{ backgroundColor: '#9b2c8d' }}
          onClick={() => navigate('/products')}
        >
          <i className="bi bi-shop me-2"></i>Continue Shopping
        </button>
      </div>
    );
  }

  const savings = cartItems.reduce(
    (total, item) => total + (item.product.originalPrice - item.product.price) * item.quantity, 0
  );

  return (
    <div className="container py-4">
      <h4 className="fw-bold mb-4">
        <i className="bi bi-cart3 me-2"></i>My Cart ({cartItems.length} items)
      </h4>

      <div className="row g-4">
        <div className="col-lg-8">
          {cartItems.map(item => (
            <CartItemComponent
              key={item.product.id}
              item={item}
              onRemove={removeFromCart}
              onQuantityChange={updateQuantity}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm sticky-top" style={{ top: '80px' }}>
            <div className="card-header bg-white fw-bold">
              <i className="bi bi-receipt me-2"></i>Order Summary
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span>₹{getTotalPrice()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 text-success">
                <span>You Save</span>
                <span>-₹{savings}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Delivery</span>
                <span className="text-success">FREE</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
                <span>Total</span>
                <span>₹{getTotalPrice()}</span>
              </div>

              <button
                className="btn w-100 text-white fw-bold py-3"
                style={{ backgroundColor: '#9b2c8d' }}
                onClick={handleCheckout}
              >
                <i className="bi bi-bag-check me-2"></i>Place Order
              </button>

              <button
                className="btn btn-outline-secondary w-100 mt-2"
                onClick={() => navigate('/products')}
              >
                <i className="bi bi-arrow-left me-2"></i>Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;