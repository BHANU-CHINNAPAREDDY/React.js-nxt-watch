import ThemeContext from "../../context/ThemeContext"
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'
import { DarkModeButton, GlobalStyles, HamburgerIcon, LightModeButton, LogoutButtonDesktop, LogoutButtonMobile, LogoutPopupButton, LogoutPopupButtonsContainer, LogoutPopupContainer, LogoutPopupContent, MenuPopupCloseButton, MenuPopupCloseButtonContainer, MenuPopupCloseIcon, MenuPopupContainer, MenuPopupContent, NavbarContainer, NavItemsContainer, ProfileIcon, ProfileIconImage, WebsiteLogo, WebsiteLogoLink } from "./styledComponents"
import Menu from "../Menu"

const Header = props=>{
    const onClickLogout = ()=>{
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
    }
    return(
        <>   
            <GlobalStyles/>
            <ThemeContext.Consumer>
                {
                    value =>{
                        const {darkTheme, toggleTheme} = value
                        const websiteLogoUrl = darkTheme ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png' : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

                        const renderLogoutButton =()=>(
                            <Popup
                                modal
                                className="logout-popup"
                                trigger={
                                    <div>
                                        <LogoutButtonMobile/>
                                        <LogoutButtonDesktop type="button" $darkTheme={darkTheme}>Logout</LogoutButtonDesktop>
                                    </div>
                                }
                                position={"bottom center"}
                            >
                                {
                                    close=>(
                                        <LogoutPopupContainer $darkTheme={darkTheme}>
                                            <LogoutPopupContent $darkTheme={darkTheme}>Are you sure you want to logout?</LogoutPopupContent>
                                            <LogoutPopupButtonsContainer>
                                                <LogoutPopupButton type="button" onClick={close} $outline $darkTheme={darkTheme}>Cancel</LogoutPopupButton>
                                                <LogoutPopupButton type="button" onClick={onClickLogout}>Confirm</LogoutPopupButton>
                                            </LogoutPopupButtonsContainer>
                                        </LogoutPopupContainer>
                                    )
                                }
                            </Popup>
                        )

                        const renderMenuPopup =()=>(
                            <Popup
                                modal
                                trigger={
                                    <div>
                                        <HamburgerIcon/>
                                    </div>
                                }
                            >
                                {
                                    close=>(
                                        <MenuPopupContainer $darkTheme={darkTheme}>
                                            <MenuPopupCloseButtonContainer>
                                                <MenuPopupCloseButton type="button" onClick={close} $darkTheme={darkTheme}>
                                                    <MenuPopupCloseIcon/>
                                                </MenuPopupCloseButton>
                                            </MenuPopupCloseButtonContainer>
                                            <MenuPopupContent>
                                                <Menu closePopup={close}/>
                                            </MenuPopupContent>
                                        </MenuPopupContainer>
                                    )
                                }
                            </Popup>
                        )

                        return(
                            <NavbarContainer $darkTheme={darkTheme}>
                                <WebsiteLogoLink to='/'>
                                    <WebsiteLogo src={websiteLogoUrl} alt="website logo"/>
                                </WebsiteLogoLink>
                                <NavItemsContainer $darkTheme={darkTheme}>
                                    {darkTheme? <LightModeButton onClick={toggleTheme}/>: <DarkModeButton onClick={toggleTheme}/>}
                                    {/* <HamburgerIcon/> */}
                                    {renderMenuPopup()}
                                    <ProfileIcon type="button">
                                        <ProfileIconImage src='https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png' alt="profile"/>
                                    </ProfileIcon>
                                    {renderLogoutButton()}
                                </NavItemsContainer>
                            </NavbarContainer>
                        )
                    }
                }
            </ThemeContext.Consumer>
        </>
    )
}
export default withRouter(Header)