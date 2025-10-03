import { Component } from "react";
import Cookies from 'js-cookie'
import { ErrorMessage, FormInput, FormLabel, GlobalStyles, LoginButton, LoginFormAppContainer, LoginFormContainer, ShowPasswordCheckBox, ShowPasswordContainer, ShowPasswordLabel, WebsiteLogo } from "./styledComponents";
import { Redirect } from "react-router-dom/cjs/react-router-dom.min";
import ThemeContext from "../../context/ThemeContext";

class LoginForm extends Component{
    state ={
        username:'',
        password:'',
        showPassword: false,
        showErrorMessage: false,
        errorMsg: ''
    }

    toggleShowPassword = ()=>{
        this.setState(prevState =>({
            showPassword: !prevState.showPassword
        }))
    }

    changeInput = event =>{
        this.setState({
            [event.target.name]: event.target.value
        })
    }

    submitForm = async event=>{
        event.preventDefault()
        const {username, password} = this.state
        const userDetails = {
            username,
            password
        }
        const apiUrl = 'https://apis.ccbp.in/login'
        const options ={
            method: "POST",
            body: JSON.stringify(userDetails)
        }

        const response = await fetch(apiUrl, options)
        const responseData = await response.json()
        if(response.ok){
            this.submitSuccess(responseData.jwt_token)
        }
        else{
            this.submitFailure(responseData.error_msg)
        }
    }

    submitSuccess =(jwtToken)=>{
        const {history} = this.props
        Cookies.set('jwt_token', jwtToken, {expires:30})
        history.replace('/')
    }

    submitFailure = errorMsg =>{
        this.setState({
                showErrorMessage: true,
                errorMsg
            })
    }

    render(){
        return( 
            <ThemeContext.Consumer>
                {
                    value =>{
                        const{darkTheme}= value
                        const jwtToken = Cookies.get('jwt_token')
                        if (jwtToken !== undefined){
                            return <Redirect to='/'/>
                        }
                        const {username, password, showPassword, showErrorMessage, errorMsg} = this.state
                        const passwordInputType = showPassword ? 'text' : 'password'
                        const websiteLogoUrl = darkTheme ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png' : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                        return(
                        <>
                            <GlobalStyles/>
                            <LoginFormAppContainer $darkTheme={darkTheme}>
                                <LoginFormContainer onSubmit={this.submitForm} $darkTheme={darkTheme}>
                                    <WebsiteLogo src={websiteLogoUrl} alt="website logo"/>
                                    <FormLabel htmlFor="username" $darkTheme={darkTheme}>Username</FormLabel>
                                    <FormInput type='text' id='username' placeholder="Username" name='username' value={username} onChange={this.changeInput} $darkTheme={darkTheme}/>
                                    <FormLabel htmlFor="username" $darkTheme={darkTheme}>password</FormLabel>
                                    <FormInput type={passwordInputType} id='password' placeholder="Password" name='password' value={password} onChange={this.changeInput} $darkTheme={darkTheme}/>
                                    <ShowPasswordContainer>
                                        <ShowPasswordCheckBox type="checkbox" name="showPassword" id='showPassword' value={showPassword} checked={showPassword} onChange={this.toggleShowPassword} />
                                        <ShowPasswordLabel htmlFor="showPassword" $darkTheme={darkTheme} >Show Password</ShowPasswordLabel>
                                    </ShowPasswordContainer>
                                    <LoginButton type='submit'>Login</LoginButton>
                                    {showErrorMessage && <ErrorMessage $darkTheme={darkTheme}>* {errorMsg}</ErrorMessage>}
                                </LoginFormContainer>
                            </LoginFormAppContainer>
                        </>
                        )
                    }
                }
            </ThemeContext.Consumer>
        )
    }
}
export default LoginForm