import { Component } from "react";
import Cookies from 'js-cookie'
import {SearchContainer, SearchContainerInput, SearchContainerIconContainer ,SearchContainerIcon, VideosContainer, PremiumBannerSection, PremiumBannerSectionCloseContainer, CloseButton, PremiumBannerSectionImg, PremiumBannerSectionDescritpion, GetPremiumButton, NoSearchResultsContainer, NoSearchResultsImage, NoSearchResultsHeading, NoSearchResultsDescription, NoSearchResultsRetryButton} from './styledComponents'
import ThemeContext from "../../context/ThemeContext";
import FailureView from "../FailureView";
import VideoItem from "../VideoItem";
import LoadingView from "../LoadingView";

const apiStatusConstants = {
    initial: "INITIAL",
    inProgress : "IN_PROGRESS",
    failure : 'FAILURE',
    success : 'SUCCESS'
}

class Videos extends Component{
    state={
        apiStatus: apiStatusConstants.initial,
        userSearch:'',
        videosList: [],
        showBanner: true
    }
    componentDidMount(){
        this.getVideos()
    }

    getVideos = async (userSearch="") =>{
        this.setState({
            apiStatus: apiStatusConstants.inProgress
        })
        const jwtToken = Cookies.get('jwt_token')
        const apiUrl = `https://apis.ccbp.in/videos/all?search=${userSearch}`
        const options ={
            method: "GET",
            headers: {
                authorization: `Bearer ${jwtToken}`
            }
        }
        try{
            const response = await fetch(apiUrl, options)
            const responseData = await response.json()
            if( response.ok){
                const videos = responseData.videos
                // console.log(videos)
                const updatedVideos = videos.map(eachVideo=>({
                    channel: {
                        name: eachVideo.channel.name,
                        profileImageUrl: eachVideo.channel.profile_image_url
                    },
                    id: eachVideo.id,
                    publishedAt: eachVideo.published_at,
                    thumbnailUrl: eachVideo.thumbnail_url,
                    title: eachVideo.title,
                    viewCount: eachVideo.view_count
                }))
                // console.log(updatedVideos)
                this.setState({
                    videosList: updatedVideos,
                    apiStatus: apiStatusConstants.success
                })
            }
            else{
                this.setState({
                    videosList:[],
                    apiStatus: apiStatusConstants.failure
                })
            }
        }
        catch(error){
            this.setState({
                videosList:[],
                apiStatus: apiStatusConstants.failure
            })
        }
    }

    closeBanner = ()=>{
        this.setState({
            showBanner: false
        })
    }

    renderPremiumBanner =()=>(
        <PremiumBannerSection>
            <PremiumBannerSectionCloseContainer>
                <CloseButton onClick={this.closeBanner}/>
            </PremiumBannerSectionCloseContainer>
            <PremiumBannerSectionImg src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png" alt="logo"/>
            <PremiumBannerSectionDescritpion>
                Buy Nxt Watch Premium prepaid plans with UPI
            </PremiumBannerSectionDescritpion>
            <GetPremiumButton type="button">
                GET IT NOW
            </GetPremiumButton>
        </PremiumBannerSection>
    )

    changeSearchInput = event =>{
        this.setState({
            userSearch: event.target.value
        })
    }

    fetchUserSearchVideos = ()=>{
        const {userSearch} = this.state
        this.getVideos(userSearch)
    }

    renderSearchContainer=()=>{
        const {userSearch} = this.state
        return(
            <ThemeContext.Consumer>
                {
                    value=>{
                        const{darkTheme}= value
                        return(
                            <SearchContainer>
                                <SearchContainerInput type="search" placeholder="Search" value={userSearch} onChange={this.changeSearchInput} $darkTheme={darkTheme}/>
                                <SearchContainerIconContainer onClick={this.fetchUserSearchVideos}>
                                    <SearchContainerIcon/>
                                </SearchContainerIconContainer>
                            </SearchContainer>
                        )
                    }
                }
            </ThemeContext.Consumer>
        )
    }

    renderVideos =()=>{
        const {videosList} = this.state
        return(
            <VideosContainer>
                {videosList.map(eachVideo=> <VideoItem key={eachVideo.id} videoDetails={eachVideo}/>)}
            </VideosContainer>
        )
        
    }

    renderNoSearchResults =()=>(
        <ThemeContext.Consumer>
            {
                value=>{
                    const {darkTheme} = value
                    return(
                        <NoSearchResultsContainer $darkTheme={darkTheme}>
                            <NoSearchResultsImage src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png" alt='no videos'/>
                            <NoSearchResultsHeading $darkTheme={darkTheme}>
                                No Search results found
                            </NoSearchResultsHeading>
                            <NoSearchResultsDescription $darkTheme={darkTheme}>
                                Try different keywords or remove search filter.
                            </NoSearchResultsDescription>
                            <NoSearchResultsRetryButton type="button" onClick={this.getVideos} $darkTheme={darkTheme}>
                                Retry
                            </NoSearchResultsRetryButton>
                        </NoSearchResultsContainer>
                    )
                }
            }
        </ThemeContext.Consumer>
        
    )

    renderFinalView = ()=>{
        const {apiStatus, showBanner, videosList} = this.state
        switch (apiStatus){
            case apiStatusConstants.inProgress:
                return <LoadingView/>
            case apiStatusConstants.failure:
                return <FailureView retry={this.getVideos}/>
            case apiStatusConstants.success:
                return(
                     <>
                        {showBanner ? this.renderPremiumBanner(): null}
                        {this.renderSearchContainer()}
                        {videosList.length>0? this.renderVideos() : this.renderNoSearchResults()}
                    </>
                )
            default: 
                return null
        }
    }

    render(){
        return(
            this.renderFinalView()
        )
    }
}
export default Videos