import SavedVideosContext from "../../context/SavedVideosContext"
import ThemeContext from "../../context/ThemeContext"
// import SavedVideoItem from "../SavedVideoItem"
import { NoSavedVideosContainer, NoSavedVideosDescription, NoSavedVideosHeading, NoSavedVideosImage, SavedVideosContainer, BannerContainer, BannerLogoContainer, BannerLogo, BannerText } from "./styledComponents"
import TrendingVideoItem from "../TrendingVideoItem"

const SavedVideos = ()=>{

    const renderNoSavedVideosView =()=>(
        <ThemeContext.Consumer>
            {
                value=>{
                    const {darkTheme} = value
                    return(
                        <NoSavedVideosContainer>
                            <NoSavedVideosImage src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png" alt="no saved videos"/>
                            <NoSavedVideosHeading $darkTheme={darkTheme}>
                                No Saved Videos found
                            </NoSavedVideosHeading>
                            <NoSavedVideosDescription $darkTheme={darkTheme}>
                                You can save your videos while watching them
                            </NoSavedVideosDescription>
                        </NoSavedVideosContainer>
                    )
                }
            }
        </ThemeContext.Consumer>
    )

    const renderBanner=()=>(
        <ThemeContext.Consumer>
            {
                value =>{
                    const {darkTheme} = value
                    return(
                        <BannerContainer $darkTheme={darkTheme}>
                            <BannerLogoContainer $darkTheme={darkTheme}>
                                <BannerLogo/>
                            </BannerLogoContainer>
                            <BannerText $darkTheme={darkTheme}>Saved Videos</BannerText>
                        </BannerContainer>
                    )
                }
            }
        </ThemeContext.Consumer>
        
    )
    
    const renderSavedVideos =()=>(
        <SavedVideosContext.Consumer>
            {
                value =>{
                    const {savedVideos} = value
                    if(savedVideos.length > 0){
                        return(
                            <ThemeContext.Consumer>
                                {
                                    value=>{
                                        const {darkTheme} = value
                                        return(
                                            <>
                                                {renderBanner()}
                                                <SavedVideosContainer $darkTheme={darkTheme}>
                                                    {savedVideos.map(eachVideo =>
                                                        <TrendingVideoItem key={eachVideo.id} videoDetails={eachVideo}/>
                                                    )}
                                                </SavedVideosContainer>
                                            </>
                                        ) 
                                    }
                                }
                            </ThemeContext.Consumer>
                        )
                    }
                    else{
                        return renderNoSavedVideosView()
                    }
                }
            } 
            
        </SavedVideosContext.Consumer>
    )

    return(
        renderSavedVideos()
    )
}
export default SavedVideos