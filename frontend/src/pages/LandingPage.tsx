import React from 'react';
import { Container, Typography, Button, Box, Grid, Paper, Card, CardContent, Avatar } from '@mui/material';
import { Link } from 'react-router-dom';
import { CloudUpload, QuestionAnswer, Security, AutoAwesome } from '@mui/icons-material';

const LandingPage: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 8, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          <AutoAwesome sx={{ mr: 2, fontSize: '2.5rem' }} />
          RAG Knowledge Assistant
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 4, color: 'text.secondary' }}>
          Transform your documents into an intelligent knowledge base. Upload, ask, and discover insights instantly.
        </Typography>
        <Box sx={{ mt: 6 }}>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/signup"
            sx={{
              mr: 3,
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              borderRadius: 3,
              boxShadow: 3,
              '&:hover': { transform: 'translateY(-2px)', boxShadow: 6 }
            }}
          >
            Start Your Journey
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/login"
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              borderRadius: 3,
              borderWidth: 2,
              '&:hover': { borderWidth: 2, transform: 'translateY(-2px)' }
            }}
          >
            Sign In
          </Button>
        </Box>
      </Box>

      <Grid container spacing={4} sx={{ mt: 8 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 3,
            borderRadius: 3,
            boxShadow: 3,
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 60, height: 60, mb: 2 }}>
              <CloudUpload fontSize="large" />
            </Avatar>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Smart Document Upload
            </Typography>
            <Typography sx={{ textAlign: 'center', color: 'text.secondary' }}>
              Seamlessly upload PDF, TXT, and DOCX files. Our AI processes and indexes your content for lightning-fast retrieval.
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 3,
            borderRadius: 3,
            boxShadow: 3,
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <Avatar sx={{ bgcolor: 'secondary.main', width: 60, height: 60, mb: 2 }}>
              <QuestionAnswer fontSize="large" />
            </Avatar>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Intelligent Q&A
            </Typography>
            <Typography sx={{ textAlign: 'center', color: 'text.secondary' }}>
              Ask natural language questions and receive precise answers grounded in your documents. No more endless searching!
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 3,
            borderRadius: 3,
            boxShadow: 3,
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <Avatar sx={{ bgcolor: 'success.main', width: 60, height: 60, mb: 2 }}>
              <Security fontSize="large" />
            </Avatar>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Secure & Private
            </Typography>
            <Typography sx={{ textAlign: 'center', color: 'text.secondary' }}>
              Your documents are processed locally and stored securely. Full control over your data with enterprise-grade privacy.
            </Typography>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 12, textAlign: 'center', py: 6, bgcolor: 'grey.50', borderRadius: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Ready to Unlock Your Documents' Potential?
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, color: 'text.secondary' }}>
          Join thousands of users who have transformed their workflow with AI-powered knowledge management.
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/signup"
          sx={{
            px: 6,
            py: 2,
            fontSize: '1.2rem',
            borderRadius: 3,
            boxShadow: 4,
            '&:hover': { transform: 'scale(1.05)', boxShadow: 8 }
          }}
        >
          Get Started Now
        </Button>
      </Box>
    </Container>
  );
};

export default LandingPage;
