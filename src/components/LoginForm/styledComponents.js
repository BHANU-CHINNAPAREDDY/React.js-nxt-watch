import styled,{createGlobalStyle} from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
`;

export const LoginFormAppContainer = styled.div `
  background-color: ${props => (props.$darkTheme ? '#181818': '#f9f9f9')};
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Roboto';
  padding: 20px;
`

export const LoginFormContainer = styled.form`
  background-color: ${props=>(props.$darkTheme? '#0f0f0f' :"#ffffff")};
  padding: 20px 20px 40px 20px;
  display: flex;
  flex-direction: column;
  row-gap: 5px;
  width: 100%;
  border-radius: 10px;
  @media (min-width:768px){
    width: 500px;
    padding: 50px;
  }
`

export const WebsiteLogo = styled.img `
  align-self: center;
  width: 130px;
  margin: 10px;
  @media (min-width:768px){
    width: 150px;
  }
`
export const FormLabel = styled.label `
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  color: ${props => (props.$darkTheme ? '#ffffff' : '#616e7c')};
  margin-top: 20px;
`
export const FormInput = styled.input `
  width: 100%;
  height: 40px;
  outline: none;
  border: 1px solid #cbd5e1;
  border-radius: 5px;
  padding: 10px;
  font-size: 17px;
  font-family: 'Roboto';
  background-color: transparent;
  color:  ${props => (props.$darkTheme ? '#f8fafc' : '#383838')};
`
export const ShowPasswordContainer = styled.div `
  display: flex;
  align-items: center;
  column-gap: 5px;
  margin-top: 5px;
`
export const ShowPasswordCheckBox = styled.input`
  outline: none;
  border: 2px solid #7e858e;
  border-radius: 8px;
  height: 15px;
  width: 15px;
`

export const ShowPasswordLabel = styled.label `
  color: ${props=> (props.$darkTheme? '#ffffff' : '#231f20')};
  font-size:16px;
  font-weight: bold;
`

export const LoginButton = styled.button`
  align-self: stretch;
  text-align: center;
  background-color: #3b82f6;
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 600;
  border: none;
  outline: none;
  border-radius: 6px;
  padding: 10px;
  margin-top: 20px;
  margin-bottom: 5px;
  cursor: pointer;
`

export const ErrorMessage = styled.p `
  font-size: 14px;
  color: ${props=> (props.$darkTheme ? '#ff0000': ' #ff0b37')};
  font-weight: 600;
`