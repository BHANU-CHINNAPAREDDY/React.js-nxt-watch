import {v4 as uuidv4} from 'uuid'
import {GamingIcon, HomeIcon, MenuContainer, SavedIcon, TrendingIcon } from "./styledComponents";
import MenuItem from "../MenuItem";
import ThemeContext from "../../context/ThemeContext";

const menuItems = [
    {
        id: uuidv4(),
        name: 'Home',
        icon: HomeIcon,
        route: '/'
    },
    {
        id: uuidv4(),
        name: 'Trending',
        icon: TrendingIcon,
        route: '/trending'
    },
    {
        id: uuidv4(),
        name: 'Gaming',
        icon : GamingIcon,
        route: '/gaming'
    },
    {
        id: uuidv4(),
        name: 'Saved Videos',
        icon: SavedIcon,
        route: '/saved-videos'
    }
]

const Menu = (props) =>(
    <ThemeContext.Consumer>
        {
            value=>{
                const {darkTheme}= value
                return(
                    <MenuContainer $darkTheme={darkTheme}>
                        {menuItems.map(eachMenuItem=><MenuItem key={eachMenuItem.id} menuItemDetails={eachMenuItem} closePopup={props.closePopup}/>)}
                    </MenuContainer>
                )
            }
        }
    </ThemeContext.Consumer>
)

export default Menu