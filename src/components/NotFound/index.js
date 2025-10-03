import ThemeContext from "../../context/ThemeContext"
// import Header from "../Header"
// import Sidebar from "../Sidebar"
// import { HeaderContainer, NotFoundContainer, NotFoundContentContainer, NotFoundDescription, NotFoundHeading, NotFoundImage, NotFoundSidebarAndContentContainer, SiderbarContainer } from "./styledComponents"
import {NotFoundContentContainer, NotFoundImage, NotFoundHeading, NotFoundDescription} from './styledComponents'

const NotFound = ()=>(
    <ThemeContext.Consumer>
        {
            value=>{
                const {darkTheme} = value
                const notFoundImageUrl = darkTheme ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png': 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
                {/* return(
                    <NotFoundContainer>
                        <HeaderContainer>
                            <Header/>
                        </HeaderContainer>
                        <NotFoundSidebarAndContentContainer>
                            <SiderbarContainer>
                                <Sidebar/>
                            </SiderbarContainer>
                            <NotFoundContentContainer $darkTheme={darkTheme}>
                                <NotFoundImage src={notFoundImageUrl} alt='not found'/>
                                <NotFoundHeading $darkTheme={darkTheme}>Page Not Found</NotFoundHeading>
                                <NotFoundDescription $darkTheme={darkTheme}>We are sorry, the page you requested could not be found</NotFoundDescription>
                            </NotFoundContentContainer>
                        </NotFoundSidebarAndContentContainer>
                     </NotFoundContainer>
                ) */}
                return(
                    <NotFoundContentContainer $darkTheme={darkTheme}>
                        <NotFoundImage src={notFoundImageUrl} alt='not found'/>
                        <NotFoundHeading $darkTheme={darkTheme}>Page Not Found</NotFoundHeading>
                        <NotFoundDescription $darkTheme={darkTheme}>We are sorry, the page you requested could not be found</NotFoundDescription>
                    </NotFoundContentContainer>
                )
            }
        }
    </ThemeContext.Consumer>
)
export default NotFound

