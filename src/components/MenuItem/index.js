import ActiveRouteContext from '../../context/ActiveRouteContext'
import ThemeContext from '../../context/ThemeContext'
import { MenuItemContainer, MenuItemIcon, MenuItemLink, MenuItemName } from './styledComponents'
const MenuItem = props =>{
    const {menuItemDetails} = props
    const {name, icon:Icon, route} = menuItemDetails
    return(
        <ActiveRouteContext.Consumer>
            {
                value =>{
                    const {activeRoute, changeActiveRoute} = value
                    const onClickMenuItem =()=>{
                        changeActiveRoute(route)
                    }
                    const isActive = activeRoute === route 
                    const handleOnclick =()=>{
                        onClickMenuItem()
                        if(props.closePopup){
                            props.closePopup()
                        }
                    }
                    return(
                        <ThemeContext.Consumer>
                            {
                                value =>{
                                    const {darkTheme}= value
                                    return(
                                        <MenuItemLink to={route} $active={isActive} $darkTheme={darkTheme} onClick={handleOnclick}>
                                            <MenuItemContainer>
                                                <MenuItemIcon type='button' $active={isActive}>
                                                    <Icon/>
                                                </MenuItemIcon>
                                                <MenuItemName $active={isActive} $darkTheme={darkTheme}>{name}</MenuItemName>
                                            </MenuItemContainer>
                                        </MenuItemLink>
                            )
                                }
                            }
                        </ThemeContext.Consumer> 
                    )
                }
            }
        </ActiveRouteContext.Consumer>
        
    )
}
export default MenuItem