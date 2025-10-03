import { Link } from "react-router-dom";
import styled from "styled-components";

export const VideoLink = styled(Link)`
    text-decoration: none;
`
export const VideoContainer = styled.li`
    display: flex;
    flex-direction: column;
    font-family: 'Roboto';
    @media (min-width:576px){
        flex-direction: row;
        padding: 10px;
    }
`
export const VideoThumbnail = styled.img`
    width: 100%;
    max-height: 220px;
    @media (min-width:576px){
        width: 40%;
        max-height: 260px;
    }
`
export const VideoDescriptionContainer = styled.div`
    display: flex;
    column-gap: 10px;
    align-items: center;
    padding: 10px;
    @media (min-width:576px){
        align-items: start;
        padding: 0px 20px;
    }
`
export const VideoChannelICon = styled.img`
    height: 35px;
    width: 35px;
    border-radius: 40px;
    @media (min-width:576px){
        display: none;
    }
`
export const VideoNameAndStatsContainer = styled.div`
    display: flex;
    flex-direction: column;
    row-gap: 10px;
`
export const VideoName = styled.p`
    font-size: 15px;
    font-weight: 600;
    color: ${props=>(props.$darkTheme?'#f1f1f1':'#212121')};
    margin: 0px;
    @media (min-width:576px){
        font-size: 18px;
    }
    @media (min-width:768px){
        font-size: 20px;
    }
`
export const VideoStatsContainer = styled.ul`
    display: flex;
    column-gap: 10px;
    list-style-type: none;
    padding: 0px;
    color: #616e7c;
`
export const VideoStat = styled.li`
    font-size: 13px;
    @media (max-width:566px){
        &:nth-child(n+2) {
            list-style-type: disc;
            margin-left: 10px;
        }
    }
    @media (min-width:576px){
        font-size: 15px;
        &:first-child{
            display: none;
        }
        &:nth-child(n+3) {
            list-style-type: disc;
            margin-left: 15px;
        }
    }
    @media (min-width:768px){
        font-size: 18px;
    }
`
export const ChannelName = styled.p`
    font-size: 15px;
    color: #616e7c;
    padding: 0px;
    margin: 0px;
    /* margin-bottom: 5px; */
    @media (max-width:566px){
        display: none;
    }
    @media (min-width:768px){
        font-size: 18px;
    }
`