import ThemeContext from "../../context/ThemeContext"
import { GameContainer, GameLink, GameViews, GameThumbnail, GameTitle } from "./styledComponents"

const GameVideoItem = props =>{
    const {videoDetails} = props
    const {id, title, thumbnailUrl, viewCount} = videoDetails

    return(
        <ThemeContext.Consumer>
            {
                value =>{
                    const {darkTheme}=value
                    return(
                        <GameLink to={`/videos/${id}`}>
                            <GameContainer>
                                <GameThumbnail src={thumbnailUrl} alt={title}/>
                                <GameTitle $darkTheme={darkTheme}>{title}</GameTitle>
                                <GameViews $darkTheme={darkTheme}>{viewCount} Watching Worldwide</GameViews>
                            </GameContainer>
                        </GameLink>
                    )
                }
            }
            
        </ThemeContext.Consumer>
    )
}
export default GameVideoItem