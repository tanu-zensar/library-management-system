import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { Button, TextField, Select, MenuItem } from '@mui/material';

const Login: React.FC = () => {
  const [user, setUser] = useState('');
  const [role, setRole] = useState<'admin' | 'user'>('user');
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (user) dispatch(login({ user, role }));
  };

  return (
    <div>
      <TextField label="Username" value={user} onChange={(e) => setUser(e.target.value)} />
      <Select value={role} onChange={(e) => setRole(e.target.value as 'admin' | 'user')}>
        <MenuItem value="user">User</MenuItem>
        <MenuItem value="admin">Admin</MenuItem>
      </Select>
      <Button onClick={handleLogin}>Login</Button>
    </div>
  );
};

export default Login;
