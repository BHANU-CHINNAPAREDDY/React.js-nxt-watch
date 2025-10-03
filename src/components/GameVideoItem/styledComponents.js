import styled from "styled-components";
import { Link } from "react-router-dom";

export const GameLink = styled(Link)`
    text-decoration: none;
    width: 150px;
    padding: 10px;
    @media (min-width:768px){
        width: 200px;
    }
    @media (min-width: 992px){
        width: 250px;
    }
`
export const GameContainer = styled.li`
    display: flex;
    flex-direction: column;
    row-gap: 10px;
`
export const GameThumbnail = styled.img`
    width: 100%;
`
export const GameTitle = styled.p`
    font-size: 16px;
    margin: 0px;
    color: ${props=>(props.$darkTheme ? '#f4f4f4': '#212121')};
    @media (min-width:768px){
        font-size: 18px;
    }
`
export const GameViews = styled.p`
    margin: 0px;
    font-size: 15px;
    line-height: 1.5;
    color: ${props=>(props.$darkTheme?' #94a3b8':' #64748b')};
    @media (min-width:768px){
        font-size: 16px;
    }
`