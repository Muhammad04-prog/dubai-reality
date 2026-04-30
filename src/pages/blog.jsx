import React from 'react';
import { Box } from '@mui/material';
import TodoList from '../components/TodoList/TodoList';

const Blog = () => {
  return (
    <Box sx={{minHeight: '100vh', backgroundColor: '#1E1E1E', pt: 4, pb: 8, }}>
      <TodoList />
    </Box>
  );
};

export default Blog;