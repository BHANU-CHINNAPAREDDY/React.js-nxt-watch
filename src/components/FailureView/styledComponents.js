import styled from "styled-components";

export const FailureViewContainer= styled.div`
    height: 100%;
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    justify-content: center;
    align-items: center;
    background-color: ${props=>(props.$darkTheme? '#212121': '#f9f9f9')};
    font-family: 'Roboto';
`

export const FailureViewImage = styled.img`
    width: 200px;
    @media (min-width:768px){
        width: 300px;
    }
`
export const FailureViewHeading = styled.h1`
    font-size: 20px;
    color: ${props=>(props.$darkTheme? '#f4f4f4': '#231f20')};
    @media (min-width:768px){
        font-size: 22px
    }
`

export const FailureViewDescription= styled.p`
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

export const FailureViewRetryButton = styled.button`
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