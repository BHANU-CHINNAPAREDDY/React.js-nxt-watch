import styled from "styled-components";
import { HiFire } from "react-icons/hi";

export const NoSavedVideosContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100%;
    row-gap: 10px;
`
export const NoSavedVideosImage = styled.img`
    width: 90%;
    @media (min-width:576px){
        width: 400px;
    }
    @media (min-width:768px){
        width:450px
    }
`
export const NoSavedVideosHeading= styled.p`
    font-size: 25px;
    margin: 0px;
    font-weight: bold;
    color: ${props=>(props.$darkTheme? '#f1f1f1' : '#181818')};
`
export const NoSavedVideosDescription = styled.p`
    font-size: 18px;
    margin: 0px;
    color: ${props=>(props.$darkTheme? '#94a3b8': '#7e858e')};
`
export const SavedVideosContainer = styled.ul`
    list-style-type: none;
    padding: 0px;
    background-color: ${props=>(props.$darkTheme? '#0f0f0f':'#f9f9f9')};
    display: flex;
    flex-direction: column;
    row-gap: 10px;
`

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
export const BannerLogo = styled(HiFire)`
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