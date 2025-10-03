import styled from "styled-components";

export const HomeContainer = styled.div`
  height: 100vh; /* full viewport height */
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.$darkTheme ? "#181818" : "#f9f9f9")};
  overflow: hidden; /* prevent body scroll */
`

export const HeaderContainer = styled.div`
  flex-shrink: 0; /* header takes natural height */
`

export const HomeSidebarAndContentContainer = styled.div`
  flex: 1; /* take remaining space after header */
  display: flex;
  overflow: hidden; /* prevent sidebar+content container from scrolling */
`

export const SidebarContainer = styled.div`
  width: 250px;
  height: 100%; /* fill remaining vertical space */
  background-color: ${props => (props.$darkTheme ? "#212121" : "#f9f9f9")};

  @media (max-width: 767px) {
    display: none;
  }
`

export const ContentContainer = styled.div`
  flex: 1;
  overflow-y: auto; /* only content scrolls */
  font-family: "Roboto";
`
