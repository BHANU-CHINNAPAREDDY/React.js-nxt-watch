import ThemeContext from "../../context/ThemeContext";
import Menu from "../Menu";
import { ContactUsDescription, ContactUsHeading, ContactUsSection, SidebarContainer, SocialMediaIcon, SocialMediaIconButton, SocialMediaLinksContainer } from "./styledComponents";

const Sidebar =()=>(
    <ThemeContext.Consumer>
        {
            value=>{
                const {darkTheme}= value
                return(
                    <SidebarContainer $darkTheme={darkTheme}>
                        <Menu/>
                        <ContactUsSection $darkTheme={darkTheme}>
                            <ContactUsHeading>Contact Us</ContactUsHeading>
                            <SocialMediaLinksContainer>
                                <SocialMediaIconButton type="button">
                                    <SocialMediaIcon src='https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png' alt='facebook logo'/>
                                </SocialMediaIconButton>
                                <SocialMediaIconButton type="button">
                                    <SocialMediaIcon src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png" alt='twitter logo'/>
                                </SocialMediaIconButton>
                                <SocialMediaIconButton type="button">
                                    <SocialMediaIcon src='https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png' alt="linkedIn logo"/>
                                </SocialMediaIconButton>
                            </SocialMediaLinksContainer>
                            <ContactUsDescription>
                                Enjoy! Now to see your channels and recommendations!
                            </ContactUsDescription>
                        </ContactUsSection>
                    </SidebarContainer>
                )
            }
        }
    </ThemeContext.Consumer>
)
export default Sidebar