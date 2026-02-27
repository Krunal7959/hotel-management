import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../redux/reducers/authReducer';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [errorMsg, setErrorMsg] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirm) {
            setErrorMsg('Passwords do not match');
            return;
        }
        dispatch(register({ username, password }));
        navigate('/');
    };

    return (
        <div className="signup-container">
            <div className="card signup-card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: '400px', width: '100%' }}>
                <div className="card-body">
                    <div className="text-center mb-4">
                        <i className="bi bi-person-plus display-1" style={{ color: 'var(--primary-color)' }}></i>
                        <h2 className="fw-bold mt-2">Create Account</h2>
                        <p className="text-muted">Join us and start booking.</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        {errorMsg && <div className="alert alert-danger py-2 small">{errorMsg}</div>}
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
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock"></i></span>
                                <input
                                    type="password"
                                    className="form-control bg-light border-start-0 ps-0"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="form-label small fw-bold">Confirm Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock-fill"></i></span>
                                <input
                                    type="password"
                                    className="form-control bg-light border-start-0 ps-0"
                                    value={confirm}
                                    onChange={(e) => setConfirm(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow">
                            Register
                        </button>
                    </form>
                    <div className="mt-4 text-center">
                        <p className="small">
                            Already have an account? <Link to="/login" className="fw-bold">Sign in</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
