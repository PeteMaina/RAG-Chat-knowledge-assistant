import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Grid, Card, CardContent, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import axios from 'axios';
import useAuthStore from '../store/authStore';

interface Document {
  id: number;
  filename: string;
  upload_date: string;
}

const Dashboard: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await axios.get('http://localhost:8000/documents');
        setDocuments(response.data);
      } catch (error) {
        console.error('Failed to fetch documents', error);
      }
    };
    fetchDocuments();
  }, []);

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome back, {user?.email}!
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Your Documents
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  You have {documents.length} documents uploaded.
                </Typography>
                <Button component={Link} to="/upload" variant="contained" sx={{ mt: 2 }}>
                  Upload New Document
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Ask Questions
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Query your knowledge base with natural language.
                </Typography>
                <Button component={Link} to="/question" variant="contained" sx={{ mt: 2 }}>
                  Start Asking
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Recent Documents
          </Typography>
          {documents.length > 0 ? (
            documents.map((doc) => (
              <Box key={doc.id} sx={{ mb: 2, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
                <Typography variant="body1">{doc.filename}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Uploaded on {new Date(doc.upload_date).toLocaleDateString()}
                </Typography>
              </Box>
            ))
          ) : (
            <Typography variant="body2" color="text.secondary">
              No documents uploaded yet.
            </Typography>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default Dashboard;
