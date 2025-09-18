import React, {  useState } from 'react'
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import { Avatar, Grid, Paper, Typography, Link } from '@material-ui/core';
import LockIcon from '@material-ui/icons/Lock';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import userServics from '../Services/userServics';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ToastServive from 'react-material-toast';

import {useNavigate} from 'react-router-dom';

const toast = ToastServive.new({
  place:'topRight',
  duration:1,
  maxCount:8
});


const service = new userServics();


const LoginPage=()=> {
    
    const usNav=useNavigate();
    // const initialvalues={
    //         UserName: '',
    //         Password: '',
    //         UserNameFlag: false,
    //         PasswordFlag: false,
    //         open:false,
    //         message:''
    //     }
    // const [state,setState]=useState(initialvalues);

    const [UserName,setUserName]=useState("");
        const [Password,setPassword]=useState("");
        const [UserNameFlag,setUserNameFlag]=useState(false);
        const [PasswordFlag,setPasswordFlag]=useState(false);
        const [open,setopen]=useState(false);
        const [message,setmessage]=useState("");


        
  function handleChange(event) {
        let value=event.target.value;
        let state=event.target.name;

        if(state==="UserName")
        {
            setUserName(value);
        } else 
        if(state==="Password")
        {
            setPassword(value);
        } else 
        if(state==="UserNameFlag")
        {
            setUserNameFlag(value);
        } else 
        if(state==="PasswordFlag")
        {
            setPasswordFlag(value);
        }
        else 
        if(state==="open")
        {
            setopen(value);
        }
        else
        if(state==="message")
        {
            setmessage(value);
        }


    }

    
function CheckValidity() {
        console.log("Check Validity calling!!!!")
        setUserNameFlag({UserNameFlag: false});
        setPasswordFlag({PasswordFlag: false});
        if (UserName === '') {
            setUserNameFlag({ UserNameFlag: true })

        }
        if (Password === '') {
            setPasswordFlag({ PasswordFlag: true })

        }

    }
    const handleClick = () => {
        
        CheckValidity();
        if (UserName !== '' &&
            Password !== '') {
            console.log("Acceptable")
            let data = {
                userName: UserName,
                password: Password

            }
            
            service.SignInUser(data).then((data) => {
                
                console.log('Data:', data)
                if(data.data.isSuccess)
                {
                    //toast.error(data.data.message)
                    usNav('/HomePage')
                    //this.setState({open:true, message: data.data.message})
                    //sessionStorage.setItem('username', this.state.UserName)
                    console.log("Sucessfully login")
                }
                else
                {
                    console.log("Something went wrong")
                    toast.error(data.data.message)
                    setmessage({open:true, message: data.data.message})
                }
            }).catch((error) => {
                console.log('Error: ', error)
                //toast.error('Something went wrong!')
                toast.error(data.data.message)
                setmessage({open:true, message: 'Something went wrong'})
            })
        } else {
            console.log("Not Acceptable")
            toast.error('Some Fields Are Empty')
            setmessage({open:true, message: "Some Fields Are Empty"})
        }

    }

const  handleClose = (event, reason) => {
        if (reason === 'clickaway') {
          return;
        }
    
        setopen({open:false})
        
      };

     const handleChangeTab = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value }, () => {
            console.log(this.state)
        });
    }
    
        const paperstyle = { padding: 20, height: '69vh', width: 300, margin: '0px auto' }
        const avtarStyle = { backgroundColor: 'red' }

        

        return (
         
            <div className='MainContainer'>
         
                <Grid>
                    <Paper elevation={10} style={paperstyle} >
                        <Grid align='center'>
                            <Avatar style={avtarStyle}><LockIcon /></Avatar>
                            <h2>Sign In</h2></Grid>
                        
                        <div className='inputStyle'>
                            <div className='flexStyle'>
                                <TextField error={UserNameFlag} fullWidth label="User Name"
                                    name="UserName" size="small"
                                    placeholder='User Name'
                                    variant="outlined"
                                    value={UserName}
                                    onChange={handleChange} />
                            </div>
                            <div className='flexStyle'>
                               
                                <TextField error={PasswordFlag} fullWidth label="Password" type="password"
                                    name="Password" size="small"
                                    placeholder='Password'
                                    variant="outlined"
                                    value={Password}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className='flexStyle'>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            name="checkedB"
                                            color="primary"
                                        />
                                    }
                                    label="Remember me"
                                />
                            </div>
                            <div className='flexStyle'>
                                <Button fullWidth type="submit" variant="contained" color="secondary"
                                onClick={handleClick}
                                >Login</Button>

                            </div>
                            <div className='flexStyle'>
                                <Typography> <Link href="#" >
                                    Forgot Password ?
                                </Link></Typography>
                            </div>
                            <div className='flexStyle'>
                                <Typography> <Link href="#" onClick={() => handleChangeTab("event",1)}>
                                    Sign Up
                                </Link></Typography>
                            </div>
                            
                        </div>
                        
                    </Paper>
                </Grid>
                <Snackbar
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message={message}
        action={
          <React.Fragment>
            <Button color="secondary" size="small" onClick={handleClose}>
              UNDO
            </Button>
            <IconButton size="small" aria-label="close" color="inherit" onClick={handleClose}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </React.Fragment>
        }
      />

            </div>
            
        )
    }


export default LoginPage;

