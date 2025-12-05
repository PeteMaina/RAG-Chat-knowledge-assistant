import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Grid, Card, CardContent, Button, Chip, Alert, Skeleton } from '@mui/material';
import { Link } from 'react-router-dom';
import { Description, QuestionAnswer, CloudUpload, TrendingUp } from '@mui/icons-material';
import axios from 'axios';
import useAuthStore from '../store/authStore';

interface Document {
  id: number;
  filename: string;
  upload_date: string;
}

const Dashboard: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuthStore();

