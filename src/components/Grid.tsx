import React from 'react';
import { styled } from '@mui/material/styles';
import MuiGrid from '@mui/material/Grid';
import { Theme } from '@mui/material/styles';

const Grid = styled(MuiGrid)<{ component?: React.ElementType }>({});

export default Grid;