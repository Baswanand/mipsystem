CheckValidity=()=> {
    console.log("Check Validity calling!!!!")
    this.setState({
        UserNameFlag: false,
        PasswordFlag: false,
    })
    if (this.state.UserName === '') {
        this.setState({ UserNameFlag: true })

    }
    if (this.state.Password === '') {
        this.setState({ PasswordFlag: true })

    }

}
handleClick = () => {
    
    this.CheckValidity()
    if (this.state.UserName !== '' &&
        this.state.Password !== '') {
        console.log("Acceptable")
        let data = {
            userName: this.state.UserName,
            password: this.state.Password

        }
    }}

    handleClose = (event, reason) => {
        if (reason === 'clickaway') {
          return;
        }
    
        this.setState({open:false})
        
      }