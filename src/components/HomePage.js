import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Sidenav from '../components/Sidenav';


export default function HomePage(){
  
    return (
        <>
       <Box sx={{ display: 'flex' }}>
        <Sidenav/>
      <h1>Home</h1>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>

        <Typography paragraph>
          
        </Typography>
        <Typography paragraph>
        
        </Typography>
      </Box>
      
      </Box>
      </>
    )
  }

