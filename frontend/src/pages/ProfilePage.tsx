import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Alert, Paper, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [email, setEmail] = useState(user?.email || '');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleUpdate = async () => {
    // In a real app, you'd call an API to update the profile
    setMessage('Profile updated successfully!');
  };

  const handleDeleteAccount = async () => {
    // In a real app, you'd call an API to delete the account
    logout();
    navigate('/');
  };

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Profile
        </Typography>
        <Paper sx={{ p: 3, mt: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ width: 64, height: 64, mr: 2 }}>
              {user.email.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h6">{user.email}</Typography>
              <Typography variant="body2" color="text.secondary">
                Member since {new Date(user.created_at).toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
          <Typography variant="h6" gutterBottom>
            Update Profile
          </Typography>
          <TextField
            fullWidth
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button variant="contained" onClick={handleUpdate} sx={{ mr: 2 }}>
            Update Profile
          </Button>
          {message && <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert>}
        </Paper>
        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom color="error">
            Danger Zone
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Deleting your account is permanent and cannot be undone.
          </Typography>
          <Button variant="outlined" color="error" onClick={handleDeleteAccount}>
            Delete Account
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default ProfilePage;
