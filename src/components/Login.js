import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/reducers/authReducer';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { error, isAuthenticated } = useSelector((state) => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(login({ username, password }));
    };

    if (isAuthenticated) {
        navigate('/');
    }

    return (
        <div className="login-container">
            <div className="card login-card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: '400px', width: '100%' }}>
                <div className="card-body">
                    <div className="text-center mb-4">
                        <i className="bi bi-person-circle display-1" style={{ color: 'var(--primary-color)' }}></i>
                        <h2 className="fw-bold mt-2">Sign In</h2>
                        <p className="text-muted">Welcome back! Please login.</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        {error && <div className="alert alert-danger py-2 small">{error}</div>}
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Username</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0"><i className="bi bi-person"></i></span>
                                <input
                                    type="text"
                                    className="form-control bg-light border-start-0 ps-0"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    placeholder="admin"
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="form-label small fw-bold">Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock"></i></span>
                                <input
                                    type="password"
                                    className="form-control bg-light border-start-0 ps-0"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="password123"
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow">
                            Login to Account
                        </button>
                    </form>
                    <div className="mt-4 text-center">
                        <p className="small text-muted mb-1">Testing info: admin / password123</p>
                        <p className="small">
                            Don't have an account? <Link to="/signup" className="fw-bold">Sign up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
