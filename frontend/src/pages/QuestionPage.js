import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';
import axios from 'axios';

interface QueryResponse {
  answer: string;
  context: string[];
}

const QuestionPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/rag/query', { query });
      setResponse(res.data);
    } catch (error) {
      console.error('Query failed', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Ask a Question
        </Typography>
        <Typography variant="body1" gutterBottom>
          Ask questions about your uploaded documents.
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
          <TextField
            fullWidth
            label="Your Question"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            multiline
            rows={3}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Thinking...' : 'Ask'}
          </Button>
        </Box>
        {response && (
          <Paper sx={{ mt: 4, p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Answer
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              {response.answer}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" gutterBottom>
              Retrieved Context
            </Typography>
            <List>
              {response.context.map((ctx, index) => (
                <ListItem key={index}>
                  <ListItemText primary={ctx} />
                </ListItem>
              ))}
            </List>
          </Paper>
        )}
      </Box>
    </Container>
  );
};

export default QuestionPage;
