import styled, {createGlobalStyle} from "styled-components";
import { FaMoon } from "react-icons/fa";
import { MdOutlineWbSunny, MdLogout, MdClose } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import {Link} from 'react-router-dom'

export const GlobalStyles = createGlobalStyle`
    .logout-popup{
        width: 85%;
        background-color: transparent;
        @media (min-width: 400px){
            width: 350px;
        }
        @media (min-width:768px){
            width: 350px;
        }
    }
`

export const NavbarContainer = styled.nav`
    background-color: ${props => (props.$darkTheme? '#313131' : '#ffffff')};
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    @media (min-width:768px){
        padding: 15px 50px;
        /* height: 20px; */
    }
`
export const WebsiteLogoLink = styled(Link)`
    text-decoration: none;
`
export const WebsiteLogo = styled.img`
    width: 100px;
    @media (min-width:768px){
        width: 120px;
    }
`
export const NavItemsContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    column-gap: 20px;
    color: ${props=>(props.$darkTheme ? '#f8fafc': '#0f0f0f')};
`
export const DarkModeButton = styled(FaMoon)`
    height: 25px;
    width: 25px;
    cursor: pointer;
    @media (min-width: 768px){
        height: 30px;
        width: 30px;
    }
`
export const LightModeButton = styled(MdOutlineWbSunny)`
    height: 25px;
    width: 25px;
    cursor: pointer;
    @media (min-width: 768px){
        height: 30px;
        width: 30px;
    }
`
export const HamburgerIcon = styled(GiHamburgerMenu)`
    height: 25px;
    width: 25px;
    cursor: pointer;
    @media (min-width:768px){
        display: none;
    }
`
export const ProfileIcon = styled.button`
    border: none;
    outline: none;
    width: 45px;
    background-color: transparent;
    cursor: pointer;
    @media (max-width:767px){
        display: none;
    }
`
export const ProfileIconImage = styled.img`
    width: 100%;
`

export const LogoutButtonMobile = styled(MdLogout)`
    height: 25px;
    width: 25px;
    cursor: pointer;
    @media (min-width:768px){
        display: none;
    }
`
export const LogoutButtonDesktop = styled.button`
    font-family: "Roboto";
    font-size: 16px;
    font-weight: 700;
    outline: none;
    border: none;
    cursor: pointer;
    background-color: transparent;
    color: ${props=>(props.$darkTheme ? '#f8fafc': ' #3b82f6')};
    border: 1px solid ${props=>(props.$darkTheme? '#f8fafc': ' #3b82f6')};
    padding: 5px 15px;
    border-radius: 3px;
    @media (max-width:767px){
        display: none;
    }
`

export const LogoutPopupContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-family: 'Roboto';
    background-color: ${props=>(props.$darkTheme ?'#313131' : '#ffffff')};
    padding: 20px;
    border-radius: 10px;
`
export const LogoutPopupContent = styled.p`
    font-size: 18px;
    color: ${props=>(props.$darkTheme ? '#f4f4f4': '#00306e')};
    font-weight: 600;
`
export const LogoutPopupButtonsContainer = styled.div`
    width: 80%;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
`

export const LogoutPopupButton = styled.button`
    font-family: 'Roboto';
    font-size: 18px;
    font-weight: 700;
    background-color: ${props=>(props.$outline ? 'transparent' :'#3b82f6')};
    border: ${props=>(props.$outline ? props.$darkTheme? '1px solid #d7dfe9': '1px solid #cbd5e1': 'none')};
    color: ${props=>(props.$outline ? props.$darkTheme? '#d7dfe9': '#cbd5e1': '#f4f4f4')};
    outline: none;
    border-radius: 4px;
    padding: 10px;
    cursor: pointer;
`

export const MenuPopupContainer = styled.div`
    width: 100vw;
    height: 100vh;
    background-color: ${props => (props.$darkTheme? '  #313131' : '#ffffff')};
    padding-top: 30px;
    display: flex;
    flex-direction: column;
`
export const MenuPopupCloseButtonContainer = styled.div`
    align-self: flex-end;
    margin-right: 20px;
`
export const MenuPopupCloseButton = styled.button`
    background-color: transparent;
    border: none;
    outline: none;
    cursor: pointer;
    color: ${props=>(props.$darkTheme ? '#f8fafc': '#0f0f0f')};
`
export const MenuPopupCloseIcon = styled(MdClose)`
    height: 25px;
    width: 25px;
`
export const MenuPopupContent = styled.div`
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
`