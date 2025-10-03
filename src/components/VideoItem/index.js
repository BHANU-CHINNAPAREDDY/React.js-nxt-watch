import React from 'react'
import { VideoChannelImg, VideoContainer, VideoDescription, VideoDescriptionContainer, VideoTitle, VideoItemLink, VideoThumbnail, VideoDescriptionContent, VideoChannelName, VideoStats, VideoStatsContainer } from './styledComponents'
import ThemeContext from '../../context/ThemeContext'
import {formatDistanceToNow, parse} from 'date-fns'

const VideoItem = props => {
    const {videoDetails} = props
    const{channel, id, publishedAt, thumbnailUrl, title, viewCount} = videoDetails
    const {name, profileImageUrl} = channel
    return(
        <ThemeContext.Consumer>
            {
                value=>{
                    const {darkTheme}=value
                    return (
                        <VideoItemLink to={`/videos/${id}`}>
                            <VideoContainer>
                                <VideoThumbnail src={thumbnailUrl} alt={title}/>
                                <VideoDescriptionContainer>
                                    <VideoChannelImg src={profileImageUrl} alt={name}/>
                                    <VideoDescription $darkTheme={darkTheme}>
                                        <VideoTitle $darkTheme={darkTheme}>
                                            {title}
                                        </VideoTitle>
                                        <VideoDescriptionContent>
                                            <VideoChannelName>
                                                {name}
                                            </VideoChannelName>
                                            <VideoStatsContainer>
                                                <VideoStats>
                                                    {viewCount} views
                                                </VideoStats>
                                                <VideoStats>
                                                    {formatDistanceToNow(parse(publishedAt, "MMM dd, yyyy", new Date()))}
                                                </VideoStats>
                                            </VideoStatsContainer>

                                        </VideoDescriptionContent>
                                    </VideoDescription>
                                </VideoDescriptionContainer>
                            </VideoContainer>
                        </VideoItemLink>
                    )
                }
            }
        </ThemeContext.Consumer>
    )
}

export default VideoItem
