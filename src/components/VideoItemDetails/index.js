import { Component } from "react";
import Cookies from 'js-cookie';
import ThemeContext from "../../context/ThemeContext";
import {  VideoDetailsContainer, Player, VideoDescriptionContainer, VideoTitle, VideoStatsContainer, VideoStat, VideoInteractionContainer, VideoInteractionButton, LikeButton, DislikeButton, SaveButton, HorizontalLine, VideoChannelContainer, VideoChannelImgContainer, VideoChannelImg, ChannelNameSubscribersContainer, ChannelName, SubscribersCount, Description, VideoStatsAndInteractionContainerDesktop} from "../VideoItemDetails/styledComponents";
import ReactPlayer from 'react-player'
import SavedVideosContext from "../../context/SavedVideosContext";
import LoadingView from '../LoadingView'
import FailureView from '../FailureView'
import {formatDistanceToNow, parse} from 'date-fns'


const apiStatusConstants = {
    initial: "INITIAL",
    inProgress : "IN_PROGRESS",
    failure : 'FAILURE',
    success : 'SUCCESS'
}


class VideoItemDetails extends Component{
    static contextType = SavedVideosContext
    state={
        apiStatus: apiStatusConstants.initial,
        videoDetails:{},
        activeButton: '',
        isSaved: false,
    }
    componentDidMount(){
        this.getVideoDetails()
    }
    
    getVideoDetails=async ()=>{
        this.setState({
            apiStatus: apiStatusConstants.inProgress
        })
        const {match} = this.props
        const {params} = match
        const {id} = params
        // console.log(id)
        const apiUrl = `https://apis.ccbp.in/videos/${id}`
        const jwtToken = Cookies.get('jwt_token')
        const options = {
            method: "GET",
            headers: {
                authorization: `Bearer ${jwtToken}`
            }
        }
        try{
            const response = await fetch(apiUrl, options)
            const responseData = await response.json()
            if(response.ok){
                const videoDetails = responseData.video_details
                const updatedVideoDetails = {
                    id: videoDetails.id,
                    title: videoDetails.title,
                    description: videoDetails.description,
                    publishedAt: videoDetails.published_at,
                    thumbnailUrl: videoDetails.thumbnail_url,
                    videoUrl: videoDetails.video_url,
                    viewCount: videoDetails.view_count,
                    channel:{
                        name: videoDetails.channel.name,
                        profileImageUrl: videoDetails.channel.profile_image_url,
                        subscriberCount: videoDetails.channel.subscriber_count
                    }
                }
                this.setState({
                    videoDetails: updatedVideoDetails,
                    apiStatus: apiStatusConstants.success
                }, this.updateIsSaved)
                // console.log(this.state.videoDetails)
            }
            else{
                this.setState({
                    apiStatus: apiStatusConstants.failure,
                    videoDetails:{}
                })
            }
        }
        catch(error){
            this.setState({
                apiStatus: apiStatusConstants.failure,
                videoDetails:{}
            })
        }
    }

    updateIsSaved = () => {
        const { videoDetails } = this.state;
        const { savedVideos } = this.context;

        if (savedVideos && savedVideos.some(video => video.id === videoDetails.id)) {
        this.setState({ isSaved: true });
        } else {
        this.setState({ isSaved: false });
        }
    }

    updateActiveButton = (activeButton)=>(
        this.setState({
            activeButton
        })
    )

    updateSavedStatus = () => {
        const { videoDetails } = this.state;
        const { savedVideos, removeFromSavedVideos, addToSavedVideos } = this.context;

        const isAlreadySaved = savedVideos.some(video => video.id === videoDetails.id);

        if (isAlreadySaved) {
        removeFromSavedVideos(videoDetails.id); // remove by ID
        this.setState({ isSaved: false });
        } else {
        addToSavedVideos(videoDetails); // ✅ pass full object here
        this.setState({ isSaved: true });
        }
    }

    renderVideoDetails = ()=>{
        const {videoDetails, activeButton, isSaved} = this.state
        const {channel, description, publishedAt, title, videoUrl, viewCount}= videoDetails
        const {name, profileImageUrl, subscriberCount} = channel
        const saveButtonText = isSaved? 'Saved':'Save'
        return(
            <ThemeContext.Consumer>
                {
                    value=>{
                        const {darkTheme} = value
                        return(
                            <VideoDetailsContainer>
                                <Player>
                                    <ReactPlayer url={videoUrl} width={"100%"} height={"100%"} controls/>
                                </Player>
                                <VideoDescriptionContainer>
                                    <VideoTitle $darkTheme={darkTheme}>
                                        {title}
                                    </VideoTitle>
                                    <VideoStatsAndInteractionContainerDesktop>
                                        <VideoStatsContainer $darkTheme={darkTheme}>
                                            <VideoStat>
                                                {viewCount} views
                                            </VideoStat>
                                            <VideoStat>
                                                {formatDistanceToNow(parse(publishedAt, "MMM dd, yyyy", new Date()))}
                                            </VideoStat>
                                        </VideoStatsContainer>
                                        <VideoInteractionContainer>
                                            <VideoInteractionButton type="button" $activeButton={activeButton==='liked'} onClick={()=>this.updateActiveButton("liked")}>
                                                <LikeButton/>
                                                Like
                                            </VideoInteractionButton>
                                            <VideoInteractionButton type="button" $activeButton={activeButton==='disliked'} onClick={()=>this.updateActiveButton("disliked")}>
                                                <DislikeButton/>
                                                Dislike
                                            </VideoInteractionButton>
                                            <VideoInteractionButton type="button" $activeButton={isSaved} onClick={this.updateSavedStatus}>
                                                <SaveButton/>
                                                {saveButtonText}
                                            </VideoInteractionButton>
                                        </VideoInteractionContainer>
                                    </VideoStatsAndInteractionContainerDesktop>
                                    <HorizontalLine $darkTheme={darkTheme}/>
                                    <VideoChannelContainer>
                                        <VideoChannelImgContainer>
                                            <VideoChannelImg src={profileImageUrl} alt="channelImage"/>
                                        </VideoChannelImgContainer>
                                        <ChannelNameSubscribersContainer>
                                            <ChannelName $darkTheme={darkTheme}>{name}</ChannelName>
                                            <SubscribersCount $darkTheme={darkTheme}>{subscriberCount} subscribers</SubscribersCount>
                                        </ChannelNameSubscribersContainer>
                                    </VideoChannelContainer>
                                    <Description $darkTheme={darkTheme}>{description}</Description>
                                </VideoDescriptionContainer>
                            </VideoDetailsContainer>
                        )
                    }
                }
            </ThemeContext.Consumer>
        )
    }
    
    renderView =()=>{
        const {apiStatus} = this.state
        switch(apiStatus){
            case apiStatusConstants.inProgress:
                return <LoadingView/>
            case apiStatusConstants.failure:
                return <FailureView retry={this.getVideoDetails}/>
            case apiStatusConstants.success:
                return this.renderVideoDetails()
            default:
                return null
        }
    }

    render(){
        return(
            this.renderView()
        )
    }
}
export default VideoItemDetails