import styled from "styled-components";

export const SidebarContainer= styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: ${props => (props.$darkTheme? '#313131' : '#ffffff')};
    padding: 0px;
    height: 100%;
`
export const ContactUsSection = styled.div`
    display: flex;
    flex-direction: column;
    padding: 0px 20px;
    row-gap: 10px;
    color: ${props=>(props.$darkTheme? '#ffffff': '#1e293b')};
    font-family: 'Roboto';
`
export const ContactUsHeading = styled.p`
    font-size: 20px;
    font-weight: 600;
    margin: 0px;
`
export const SocialMediaLinksContainer = styled.ul`
    list-style-type: none;
    padding: 0px;
    display: flex;
    column-gap: 3px;
    margin: 0px;
`
export const SocialMediaIconButton = styled.button`
    outline: none;
    border: none;
    background-color: transparent;
    cursor: pointer;
    padding: 10px;
`
export const SocialMediaIcon = styled.img`
    width: 35px;
`
export const ContactUsDescription = styled.p`
    font-size: 18px;
    font-weight: 600;
    margin: 0px;
    padding-bottom: 10px;
`