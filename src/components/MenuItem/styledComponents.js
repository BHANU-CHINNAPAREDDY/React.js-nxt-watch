import styled from "styled-components";
import {Link} from 'react-router-dom'

export const MenuItemLink = styled(Link)`
    text-decoration: none;
    padding: 10px 0px;
    background-color: ${props=>(props.$active ? props.$darkTheme ? '#606060' : '#e2e8f0': '')};
    width: 100%;
`
export const MenuItemContainer = styled.li`
    display: flex;
    align-items: center;
    column-gap: 20px;
    width: 200px;
    margin: auto;
`
export const MenuItemIcon = styled.button`
    background-color: transparent;
    color: ${props=>(props.$active ? '#ff0b37' : '#606060')};
    border: none;
    outline: none;
    cursor: pointer;
`
export const MenuItemName = styled.p`
    font-size: 20px;
    font-weight: ${props=>(props.$active? '700': '400')};
    font-family: 'Roboto';
    margin: 0px;
    color: ${props=>(props.$darkTheme ? props.$active ? '#ffffff' : '#f4f4f4'  : props.$active ? '#313131': '#606060')};
`