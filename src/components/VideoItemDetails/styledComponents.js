import styled from "styled-components";
import { BiLike, BiDislike, BiListPlus } from "react-icons/bi";

export const VideoContainer = styled.div`
  height: 100vh; /* full viewport height */
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.$darkTheme ? "#0f0f0f" : "#f9f9f9")};
  overflow: hidden; /* prevent body scroll */
`

export const HeaderContainer = styled.div`
  flex-shrink: 0; /* header takes natural height */
`

export const SidebarAndContentContainer = styled.div`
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
export const VideoDetailsContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
`
export const Player = styled.div`
    height: 200px;
    width: 100%;
    @media (min-width:576px){
        height: 400px;
    }
    @media (min-width:768px){
      height: 500px;
    }
`
export const VideoDescriptionContainer = styled.div`
  padding: 10px;
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  font-family: 'Roboto';
`
export const VideoTitle = styled.p`
  font-size: 18px;
  color: ${props=>(props.$darkTheme ? '#f4f4f4': '#212121')};
  font-weight: 600;
  @media (min-width:768px){
    font-size: 20px;
  }
`

export const VideoStatsAndInteractionContainerDesktop = styled.div`
  display: flex;
  flex-direction: column;
  /* align-items: center; */
  @media (min-width:768px){
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`
export const VideoStatsContainer = styled.ul`
  margin: 0px;
  padding: 0px;
  list-style-type: none;
  color: ${props=>(props.$darkTheme?' #94a3b8':' #64748b')};
  display: flex;
  column-gap: 10px;
`
export const VideoStat = styled.li`
  font-size: 15px;
  font-weight: 600;
  &:nth-child(n+2) {
    list-style-type: disc;
    margin-left: 15px;
  }
  @media (min-width:768px){
    font-size: 17px;
  }
`

export const VideoInteractionContainer = styled.ul`
  list-style-type: none;
  padding: 0px;
  display: flex;
  column-gap: 20px;
  align-items: center;
`
export const VideoInteractionButton = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 5px;
  font-size: 15px;
  font-weight: 600;
  color: ${props=>(props.$activeButton?'#2563eb':'#64748b')};
`
export const LikeButton = styled(BiLike)`
  width: 30px;
  height: 30px;
`
export const DislikeButton = styled(BiDislike)`
  width: 30px;
  height: 30px;
`
export const SaveButton = styled(BiListPlus)`
  width: 30px;
  height: 30px;
`
export const HorizontalLine = styled.hr`
  width: 100%;
  border: 1px solid ${props=>props.$darkTheme?'#64748b':"#cccccc"};
  margin: 0px;
`

export const VideoChannelContainer = styled.div`
  display: flex;
  align-items: center;
  column-gap: 20px;
  margin-top: 10px;
`
export const VideoChannelImgContainer = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 40%;
`
export const VideoChannelImg = styled.img`
  width: 100%;
`
export const ChannelNameSubscribersContainer = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 10px;
`
export const ChannelName = styled.p`
  font-size: 16px;
  font-weight: bold;
  margin: 0px;
  color: ${props=>(props.$darkTheme ? '#f4f4f4': '#212121')};
  @media (min-width:768px){
    font-size: 18px;
  }
`
export const SubscribersCount = styled.p`
  font-size: 14px;
  margin: 0px;
  color: ${props=>(props.$darkTheme?' #94a3b8':' #64748b')};
  font-weight: 600;
  @media (min-width:768px){
    font-size: 16px;
  }
`
export const Description = styled.p`
  font-size: 14px;
  line-height: 1.5;
  color: ${props=>(props.$darkTheme?' #94a3b8':' #64748b')};
  /* font-weight: 600; */
  @media (min-width:768px){
    font-size: 16px;
  }
`