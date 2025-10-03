import styled from "styled-components"
import {MdSearch, MdClose} from 'react-icons/md'


export const PremiumBannerSection = styled.div`
    background-color: #ffffff;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    @media (min-width:567px){
        background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
        background-size: cover;
        height: 250px;
    }
`
export const PremiumBannerSectionCloseContainer = styled.div`
    align-self: flex-end;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
`
export const CloseButton = styled(MdClose)`
    height: 20px;
    width: 20px;
`
export const PremiumBannerSectionImg = styled.img`
    width: 120px;
`
export const PremiumBannerSectionDescritpion = styled.p`
    font-size: 16px;
    font-weight: 600;
    color: #383838;
    width: 60%;
    line-height: 1.5;
    @media (min-width:768px){
        width: 300px;
        font-size: 18px;
    }
`
export const GetPremiumButton = styled.button`
    background-color: transparent;
    color: #231f20;
    font-family: 'Roboto';
    font-size: 15px;
    font-weight: 600;
    border: 2px solid #231f20;
    padding: 10px 25px;
    cursor: pointer;
    @media (min-width: 768px){
        font-size: 18px;
    }
`

export const SearchContainer = styled.div`
    background-color: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 40px;
    margin: 20px;
    border: 1px solid ${props=>(props.$darkTheme? '#cbd5e1': '#ebebeb')};
    @media (min-width:768px){
        width:450px
    }
`
export const SearchContainerInput = styled.input`
    font-size: 16px;
    background-color: ${props=>(props.$darkTheme? 'transparent' : '#ffffff')};
    color: ${props=>(props.$darkTheme? '#cccccc': '#909090')};
    border: none;
    font-family: 'Roboto';
    border-right: 1px solid ${props=>(props.$darkTheme? '#cbd5e1': '#ebebeb')};
    height: 100%;
    width: 80%;
    flex-grow: 1;
    padding: 10px;
    outline: none;
`
export const SearchContainerIconContainer = styled.div`
    width: 20%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-left: 1px solid ${props=>(props.$darkTheme? '#cbd5e1': '#ebebeb')};
    cursor: pointer;
`
export const SearchContainerIcon = styled(MdSearch)`
    height: 25px;
    width: 25px;
    color: ${props=>(props.$darkTheme? '#cccccc': '#909090')};
`
export const VideosContainer = styled.ul`
    list-style-type: none;
    padding: 0px;
    display: flex;
    flex-wrap: wrap;
    column-gap: 20px;
    @media (min-width: 768px){
        padding: 20px;
    }
`

export const NoSearchResultsContainer = styled.div`
    height: 100%;
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    justify-content: center;
    align-items: center;
    background-color: ${props=>(props.$darkTheme? '#212121': '#f9f9f9')};
    font-family: 'Roboto';
`
export const NoSearchResultsImage = styled.img`
     width: 200px;
    @media (min-width:768px){
        width: 300px;
    }
`
export const NoSearchResultsHeading =  styled.p`
    font-size: 20px;
    color: ${props=>(props.$darkTheme? '#f4f4f4': '#231f20')};
    @media (min-width:768px){
        font-size: 22px
    }
`
export const NoSearchResultsDescription= styled.p`
    margin: 0px;
    padding: 0px 20px;
    text-align: center;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.5;
    color: ${props=>(props.$darkTheme? '#cbd5e1':'#64748b')};
    @media(min-width:768px){
        font-size: 20px;
    }
`

export const NoSearchResultsRetryButton = styled.button`
    background-color: ${props=>(props.$darkTheme ?'#3b82f6':'#4f46e5')};
    color: #ffffff;
    font-family: 'Roboto';
    font-size: 16px;
    font-weight: 600;
    padding: 10px 20px;
    border: none;
    outline: none;
    border-radius: 5px;
    margin-top: 5px;
    cursor: pointer;
    @media(min-width:768px){
        font-size: 18px;
    }
`