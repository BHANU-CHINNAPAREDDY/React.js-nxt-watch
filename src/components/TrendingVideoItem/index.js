import ThemeContext from "../../context/ThemeContext"
import { ChannelName, VideoChannelICon, VideoContainer, VideoDescriptionContainer, VideoLink, VideoName, VideoNameAndStatsContainer, VideoStat, VideoStatsContainer, VideoThumbnail } from "./styledComponents"
import {formatDistanceToNow, parse} from 'date-fns'

const TrendingVideoItem = props =>{
    const {videoDetails} = props
    const {id, thumbnailUrl, title, channel, viewCount, publishedAt} = videoDetails
    const {name, profileImageUrl} = channel
    return(
        <ThemeContext.Consumer>
            {
                value=>{
                    const {darkTheme}= value
                    return(
                        <VideoLink to={`/videos/${id}`}>
                            <VideoContainer>
                                <VideoThumbnail src={thumbnailUrl} alt={title}/>
                                <VideoDescriptionContainer >
                                    <VideoChannelICon src={profileImageUrl} alt={name}/>
                                    <VideoNameAndStatsContainer>
                                        <VideoName $darkTheme={darkTheme}>{title}</VideoName>
                                        <ChannelName>{name}</ChannelName>
                                        <VideoStatsContainer>
                                            <VideoStat>{name}</VideoStat>
                                            <VideoStat>{viewCount} views</VideoStat>
                                            <VideoStat>
                                                {formatDistanceToNow(parse(publishedAt, "MMM dd, yyyy", new Date()))}
                                            </VideoStat>
                                        </VideoStatsContainer>
                                    </VideoNameAndStatsContainer>
                                </VideoDescriptionContainer>
                            </VideoContainer>
                        </VideoLink>
                    )
                }
            }
        </ThemeContext.Consumer>
    )
}
export default TrendingVideoItem