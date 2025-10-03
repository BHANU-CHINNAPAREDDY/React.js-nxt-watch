import { Component } from "react";
import Cookies from 'js-cookie'
import { BannerContainer, BannerLogo, BannerLogoContainer, BannerText, TrendingVideosContainer } from "./styledComponents";
import ThemeContext from "../../context/ThemeContext";
import TrendingVideoItem from "../TrendingVideoItem";
import LoadingView from "../LoadingView";
import FailureView from "../FailureView";

const apiStatusConstants ={
    initial: "INITIAL",
    inProgress: 'IN_PROGRESS',
    failure: 'FAILURE',
    success: 'SUCCESS'
}

class TrendingVideos extends Component{
    state = {
        trendingVideos:[],
        apiStatus: apiStatusConstants.initial
    }

    componentDidMount(){
        this.getTrendingVideos()
    }

    getTrendingVideos = async ()=>{
        this.setState({
            apiStatus: apiStatusConstants.inProgress
        })
        const apiUrl = 'https://apis.ccbp.in/videos/trending'
        const jwtToken = Cookies.get('jwt_token')
        const options ={
            method: "GET",
            headers:{
                Authorization: `Bearer ${jwtToken}`
            }
        }
        try{
            const response = await fetch(apiUrl, options)
            const responseData = await response.json()
            if(response.ok){
                const videos= responseData.videos
                const updatedVideos = videos.map(eachVideo=>({
                    id: eachVideo.id,
                    publishedAt: eachVideo.published_at,
                    thumbnailUrl:  eachVideo.thumbnail_url,
                    title: eachVideo.title,
                    viewCount: eachVideo.view_count,
                    channel:{
                        name: eachVideo.channel.name,
                        profileImageUrl: eachVideo.channel.profile_image_url
                    }
                }))
                this.setState({
                    apiStatus: apiStatusConstants.success,
                    trendingVideos: updatedVideos
                })
                // console.log(updatedVideos)
            }
            else{
                this.setState({
                    apiStatus: apiStatusConstants.failure
                })
            }
        }
        catch{
            this.setState({
                apiStatus: apiStatusConstants.failure,
            })
        }
    }

    renderBanner=()=>(
        <ThemeContext.Consumer>
            {
                value =>{
                    const {darkTheme} = value
                    return(
                        <BannerContainer $darkTheme={darkTheme}>
                            <BannerLogoContainer $darkTheme={darkTheme}>
                                <BannerLogo/>
                            </BannerLogoContainer>
                            <BannerText $darkTheme={darkTheme}>Trending</BannerText>
                        </BannerContainer>
                    )
                }
            }
        </ThemeContext.Consumer>
        
    )

    renderTrendingVideos =()=>{
        const {trendingVideos} = this.state
        return(
            <ThemeContext.Consumer>
                {
                    value=>{
                        const {darkTheme} = value
                        return(
                            <TrendingVideosContainer $darkTheme={darkTheme}>
                                {trendingVideos.map(eachVideo =>
                                    <TrendingVideoItem key={eachVideo.id} videoDetails={eachVideo}/>
                                )}
                            </TrendingVideosContainer>
                        ) 
                    }
                }
            </ThemeContext.Consumer>
        )
    }

    renderView = ()=>{
        const {apiStatus} = this.state
        switch(apiStatus){
            case apiStatusConstants.inProgress:
                return <LoadingView/>
            case apiStatusConstants.failure:
                return <FailureView retry={this.getTrendingVideos}/>
            case apiStatusConstants.success:
                return <>
                    {this.renderBanner()}
                    {this.renderTrendingVideos()}
                </>
            default:
                return null
        }
    }

    render(){
        return this.renderView()
    }
}

export default TrendingVideos