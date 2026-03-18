// import { useState } from 'react';
// import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import type { User } from '../types';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const res = await fetch(`http://localhost:3001/users?email=${email}&password=${password}`);
//     const data: User[] = await res.json();
//     if (data.length > 0) {
//       login(data[0]);
//       navigate('/');
//     } else {
//       setError('Invalid email or password');
//     }
//   };

//   return (
//     <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
//       <Card style={{ width: '400px' }} className="p-4 shadow-sm">
//         <h4 className="text-center mb-4">
//           <i className="bi bi-bag-heart-fill text-danger me-2"></i>Login to Meesho
//         </h4>
//         {error && <Alert variant="danger">{error}</Alert>}
//         <Form onSubmit={handleSubmit}>
//           <Form.Group className="mb-3">
//             <Form.Label>Email</Form.Label>
//             <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
//           </Form.Group>
//           <Form.Group className="mb-3">
//             <Form.Label>Password</Form.Label>
//             <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} required />
//           </Form.Group>
//           <Button variant="danger" type="submit" className="w-100">Login</Button>
//         </Form>
//         <p className="text-center mt-3">
//           Account இல்லையா? <Link to="/signup">Signup</Link>
//         </p>
//       </Card>
//     </Container>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [phone, setPhone] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent): void => {
    e.preventDefault();
    if (phone.length === 10) {
      setOtpSent(true);
    }
  };

  const handleVerifyOtp = (e: React.FormEvent): void => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="card border-0 shadow-lg rounded-4">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <i className="bi bi-bag-heart-fill display-4" style={{ color: '#9b2c8d' }}></i>
                <h4 className="fw-bold mt-2">Login to Meesho</h4>
                <p className="text-muted small">Enter your phone number to continue</p>
              </div>

              {!otpSent ? (
                <form onSubmit={handleSendOtp}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text">+91</span>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="10-digit mobile number"
                        value={phone}
                        maxLength={10}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn w-100 text-white fw-bold py-2"
                    style={{ backgroundColor: '#9b2c8d' }}
                  >
                    <i className="bi bi-send me-2"></i>Send OTP
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp}>
                  <p className="text-success text-center mb-3">
                    <i className="bi bi-check-circle me-1"></i>OTP sent to +91 {phone}
                  </p>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Enter OTP</label>
                    <input
                      type="text"
                      className="form-control text-center fs-4 letter-spacing-3"
                      placeholder="------"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn w-100 text-white fw-bold py-2"
                    style={{ backgroundColor: '#9b2c8d' }}
                  >
                    <i className="bi bi-shield-check me-2"></i>Verify OTP
                  </button>
                  <button
                    type="button"
                    className="btn btn-link w-100 mt-2 text-muted"
                    onClick={() => setOtpSent(false)}
                  >
                    Change Phone Number
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;