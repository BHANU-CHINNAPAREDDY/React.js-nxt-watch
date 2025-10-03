import styled from "styled-components";
import {Link} from 'react-router-dom'

export const VideoItemLink= styled(Link)`
    text-decoration: none;
    width: 100%;
    @media (min-width:567px){
        width: 250px;
        flex-grow: 1;
    }
    @media (min-width:768px){
        width: 360px;
        flex-grow: 0;
    }
`
export const VideoContainer = styled.li`
    width: 100%;
    display: flex;
    flex-direction: column;
    font-family: 'Roboto';
`
export const VideoThumbnail = styled.img`
    width: 100%;
`
export const VideoDescriptionContainer = styled.div`
    padding: 10px;
    display: flex;
    column-gap: 10px;
    margin: 0px;
`
export const VideoChannelImg = styled.img`
    height: 40px;
    width: 40px;
`
export const VideoDescription = styled.div`
    display: flex;
    flex-direction: column;
    /* row-gap: 10px; */
    margin: 0px;
    color: ${props=>(props.$darkTheme?'#d7dfe9':'#1e293b')};
`
export const VideoTitle = styled.p`
    color: ${props=>(props.$darkTheme? '#f1f5f9':'#1e293b')};
    font-size: 16px;
    font-weight: 600;
    margin: 0px;
`
export const VideoDescriptionContent = styled.div`
    display: flex;
    align-items: center;
    column-gap: 10px;
    @media(min-width:567px){
        flex-direction: column;
        align-items: flex-start;
    }
`
export const VideoChannelName = styled.p`
    font-size: 16px;
    margin-right: 5px;
    @media (min-width:567px){
        margin: 7px 0px;
    }
`
export const VideoStatsContainer = styled.ul`
    list-style-type: none;
    padding: 0px;
    display: flex;
    column-gap: 5px;
    @media (min-width: 567px) {
        margin-bottom: 10px;
    }
`
export const VideoStats = styled.li`
    margin-right: 10px;
    @media (max-width:566px){
        &:nth-child(n+1) {
            list-style-type: disc;
            margin-left: 10px; /* space before bullet */
        }
    }
    @media (min-width:567px){
        &:nth-child(n+2) {
            list-style-type: disc;
            margin-left: 15px; /* space before bullet */
        }
    }
`