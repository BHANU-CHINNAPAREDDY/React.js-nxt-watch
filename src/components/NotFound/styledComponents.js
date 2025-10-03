import styled from 'styled-components'

export const NotFoundContainer = styled.div`
    height: 100vh;
    background-color: ${props=>(props.$darkTheme? '#181818' :'#f9f9f9')};
    display: flex;
    flex-direction: column;
`
export const HeaderContainer = styled.div`
    flex-shrink: 0;
`
export const NotFoundSidebarAndContentContainer = styled.div`
    flex: 1;
    display: flex;
`
export const SiderbarContainer = styled.div`
    width: 250px;
    flex-shrink: 0;
    @media (max-width:767px){
        display: none;
    }
`

export const NotFoundContentContainer= styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    row-gap: 10px;
    font-family: "Roboto";
    background-color: ${props => (props.$darkTheme ? ' #181818': '#f1f1f1')};
`
export const NotFoundImage = styled.img`
    width: 300px;
    margin-bottom: 10px;
    @media (min-width:768px){
        width: 450px;
    }
`
export const NotFoundHeading = styled.h1`
    font-size: 20px;
    color: ${props=> (props.$darkTheme ? '#ffffff': '#000000')};
    margin: 0px;
    @media (min-width:768px){
        font-size: 30px;
    }
`
export const NotFoundDescription = styled.p`
    margin: 0px;
    padding-left: 30px;
    padding-right: 30px;
    font-size: 16px;
    font-weight: 600;
    color: ${props=> (props.$darkTheme ? ' #d7dfe9': '#606060')};
    text-align: center;
    @media (min-width: 768px){
        font-size: 18px;
    }
`
