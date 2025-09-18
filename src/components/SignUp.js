import { Avatar, Grid, Paper, Typography, TextField } from '@material-ui/core';
import React, { Component } from 'react'
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import Button from '@material-ui/core/Button';
import { Formik, Field, Form } from 'formik'
import userServics from '../Services/userServics';
import * as Yup from 'yup';

import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';


const service = new userServics();

export default class SignUp extends Component {
    constructor() {
        super();
        this.state = {
            UserName: '',
            DisplayName: '',
            Password: '',
            ConfirmPassword: '',
            UserNameFlag: false,
            DisplayNameFlag: false,
            PasswordFlag: false,
            ConfirmPasswordFlag: false,
            open:false,
            message:''

        }
    }

    handleChange = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value }, () => {
            console.log(this.state)
        });
    }

    ValidationSchema = Yup.object().shape({
        UserName: Yup.string().required("Required")
    })

    CheckValidity() {
        console.log("Check Validity calling!!!!")
        this.setState({
            UserNameFlag: false,
            DisplayNameFlag: false,
            PasswordFlag: false,
            ConfirmPasswordFlag: false,

        })
        if (this.state.UserName === '') {
            this.setState({ UserNameFlag: true })

        }
        if (this.state.Password === '') {
            this.setState({ PasswordFlag: true })

        }
        if (this.state.ConfirmPassword === '') {
            this.setState({ ConfirmPasswordFlag: true })

        }
        if (this.state.DisplayName === '') {
            this.setState({ DisplayNameFlag: true })

        }
    }
    handleClick = () => {
        this.CheckValidity()
        if (this.state.UserName !== ''&& 
        this.state.Password !== '' && 
        this.state.ConfirmPassword !== '' && 
        this.state.DisplayName !== '')
        {
            console.log("Acceptable")
            let data={
            userName: this.state.UserName,
            displayName: this.state.DisplayName,
            password: this.state.Password,
            confirmPassword: this.state.ConfirmPassword
        }
            
            service.SignUpUser(data).then((data)=>{
                console.log('Data:', data)
                if(data.data.isSuccess)
                {
                    this.setState({open:true, message: 'Registration Successful!'})
                    this.setState({UserName: '',ConfirmPassword: '', DisplayName: '',Password: ''});
                }
                else
                {
                    console.log("Something went wrong")
                    this.setState({open:true, message: data.data.message})
                }  
            }).catch((error)=>{
                console.log('Error: ', error)
                this.setState({open:true, message: 'Something went wrong'})
            })   
        }else{
            console.log("Not Acceptable")
            this.setState({open:true,message: 'Some Field Are Empty'})
        }


    }

    handleClose = (event, reason) => {
        if (reason === 'clickaway') {
          return;
        }
    
        this.setState({open:false})
        
      };

    render() {

        //let state = this.state;
        const paperstyle = { padding: 20, height: '69vh', width: 300, margin: '0px auto' }
        const avtarStyle = { backgroundColor: 'red' }
        const headerstyle = { margin: 0 }
        //const onSubmit = (values, props) => { console.log(values) }
        const initialValues = {
            UserName: '',
            Password: '',
            DisplayName: ''

        }


        return (
            <div className='MainContainer'>
                <Grid>
                    <Paper elevation={10} style={paperstyle}>
                        <Grid align="center">
                            <Avatar style={avtarStyle}><AddCircleOutlineIcon></AddCircleOutlineIcon></Avatar>
                            <h2 style={headerstyle}>Sign Up</h2>
                            <Typography variant='caption'>Please fill this form to create an user!</Typography>
                        </Grid>
                        <Formik initialValues={initialValues} >
                            {(props) => (

                                <Form>

                                    <div className='inputStyle'>
                                        <div className='flexStyle'>
                                            <Field as={TextField}
                                                error={this.state.UserNameFlag}
                                                fullWidth label="UserName" name="UserName"
                                                size="small" placeholder='UserName' variant="outlined"
                                                value={this.state.UserName}
                                                onChange={this.handleChange}
                                            />
                                        </div>
                                        <div className='flexStyle'>
                                            <Field as={TextField}
                                                error={this.state.DisplayNameFlag}
                                                fullWidth label="DisplayName" name="DisplayName" size="small" placeholder='Disply Name' variant="outlined"
                                                value={this.state.DisplayName}
                                                onChange={this.handleChange} />
                                        </div>
                                        <div className='flexStyle'>
                                            <Field as={TextField}
                                                error={this.state.PasswordFlag}
                                                fullWidth label="Password" type="password" name="Password" size="small" placeholder='Password' variant="outlined"
                                                value={this.state.Password}
                                                onChange={this.handleChange}
                                            />
                                        </div>
                                        <div className='flexStyle'>
                                            <Field as={TextField}
                                                error={this.state.ConfirmPasswordFlag}
                                                fullWidth label="ConfirmPassword" type="password" name="ConfirmPassword" size="small" placeholder='Password' variant="outlined"
                                                value={this.state.ConfirmPassword}
                                                onChange={this.handleChange}
                                            />
                                        </div>
                                        <div className='flexStyle'>
                                            <Button fullWidth type="submit" variant="contained" color="secondary"
                                                onClick={this.handleClick}
                                            >Sign Up</Button>

                                        </div>
                                    </div>

                                </Form>
                            )}
                        </Formik>
                    </Paper>
                </Grid>
                
                <Snackbar
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        open={this.state.open}
        autoHideDuration={6000}
        onClose={this.handleClose}
        message={this.state.message}
        action={
          <React.Fragment>
            <Button color="secondary" size="small" onClick={this.handleClose}>
              UNDO
            </Button>
            <IconButton size="small" aria-label="close" color="inherit" onClick={this.handleClose}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </React.Fragment>
        }
      />
            </div>
        )
    }
}
