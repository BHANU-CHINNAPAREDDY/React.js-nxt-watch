import styled from "styled-components";
import { MdHome, MdPlaylistAdd } from "react-icons/md";
import { HiFire } from "react-icons/hi";
import { SiYoutubegaming } from "react-icons/si";

export const HomeIcon = styled(MdHome)`
    height: 25px;
    width: 25px;
`
export const TrendingIcon = styled(HiFire)`
    height: 25px;
    width: 25px;
`
export const GamingIcon = styled(SiYoutubegaming)`
    height: 25px;
    width: 25px;
`
export const SavedIcon = styled(MdPlaylistAdd)`
    height: 25px;
    width: 25px;
`
export const MenuContainer = styled.ul`
    list-style-type: none;
    padding: 0px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: ${props => (props.$darkTheme? '#313131' : '#ffffff')};
`