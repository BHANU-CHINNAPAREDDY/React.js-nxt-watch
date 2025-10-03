import styled from "styled-components";
import { SiYoutubegaming } from "react-icons/si";

export const BannerContainer = styled.div`
    background-color: ${props=>(props.$darkTheme? '#212121':'#f1f1f1')};
    padding: 10px 20px;
    display: flex;
    align-items: center;
    column-gap: 10px;
    font-family: 'Roboto';
    @media (min-width: 768px){
        padding: 15px 35px;
    }
`
export const BannerLogoContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: ${props=>(props.$darkTheme? '#000000':'#cbd5e1')};
    height: 45px;
    width: 45px;
    border-radius: 40px;
    @media (min-width: 768px){
        height: 80px;
        width: 80px;
    }
`
export const BannerLogo = styled(SiYoutubegaming)`
    height: 25px;
    width: 25px;
    color: #ff0b37;
    @media (min-width:768px){
        height: 40px;
        width: 40px;
    }
`
export const BannerText = styled.p`
    font-size: 22px;
    font-weight: bold;
    color: ${props=>(props.$darkTheme?'#ffffff':'#000000')};
    @media (min-width:768px){
        font-size: 30px;
    }
`
export const GamingVideosContainer = styled.ul`
    list-style-type: none;
    padding: 10px;
    background-color: ${props=>(props.$darkTheme? '#0f0f0f':'#f9f9f9')};
    display: flex;
    flex-wrap: wrap;
    column-gap: 10px;
    margin: auto;
`