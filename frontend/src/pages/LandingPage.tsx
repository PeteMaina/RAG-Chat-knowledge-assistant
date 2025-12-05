import React from 'react';
import { Container, Typography, Button, Box, Grid, Paper } from '@mui/material';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to RAG Knowledge Assistant
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          Upload your documents and ask questions grounded in your content.
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button variant="contained" size="large" component={Link} to="/signup" sx={{ mr: 2 }}>
            Get Started
          </Button>
          <Button variant="outlined" size="large" component={Link} to="/login">
            Login
          </Button>
        </Box>
      </Box>
      <Grid container spacing={4} sx={{ mt: 4 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Upload Documents
            </Typography>
            <Typography>
              Easily upload PDF, TXT, and DOCX files to build your knowledge base.
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Ask Questions
            </Typography>
            <Typography>
              Query your documents with natural language and get accurate answers.
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Secure & Private
            </Typography>
            <Typography>
              Your documents are processed locally and securely stored.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default LandingPage;
