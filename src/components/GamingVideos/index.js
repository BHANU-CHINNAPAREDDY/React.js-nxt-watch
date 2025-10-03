import { Component } from "react";
import Cookies from 'js-cookie'
import LoadingView from "../LoadingView";
import FailureView from "../FailureView";
import ThemeContext from "../../context/ThemeContext";
import GameVideoItem from "../GameVideoItem";
import { BannerContainer, BannerLogoContainer, BannerLogo, BannerText, GamingVideosContainer } from "./styledComponents";

const apiStatusConstants ={
    initial: "INITIAL",
    inProgress: 'IN_PROGRESS',
    failure: 'FAILURE',
    success: 'SUCCESS'
}

class GamingVideos extends Component{
    state = {
        gamingVideos:[],
        apiStatus: apiStatusConstants.initial
    }

    componentDidMount(){
        this.getGamingVideos()
    }

    getGamingVideos = async ()=>{
        this.setState({
            apiStatus: apiStatusConstants.inProgress
        })
        const apiUrl = "https://apis.ccbp.in/videos/gaming"
        const jwtToken = Cookies.get('jwt_token')
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        }
        try{
            const response = await fetch(apiUrl, options)
            const responseData = await response.json()
            if(response.ok){
                const videos = responseData.videos
                // console.log(videos)
                const updatedVideos = videos.map(eachVideo=>(
                    {
                        id: eachVideo.id,
                        thumbnailUrl: eachVideo.thumbnail_url,
                        title: eachVideo.title,
                        viewCount: eachVideo.view_count
                    }
                ))
                this.setState({
                    apiStatus: apiStatusConstants.success,
                    gamingVideos: updatedVideos
                })
            }
            else{
                this.setState({
                    apiStatus: apiStatusConstants.failure,
                    gamingVideos:[]
                })
            }
        }
        catch{
            this.setState({
                apiStatus: apiStatusConstants.failure,
                gamingVideos:[]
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
                            <BannerText $darkTheme={darkTheme}>Gaming</BannerText>
                        </BannerContainer>
                    )
                }
            }
        </ThemeContext.Consumer>
        
    )

    renderGamingVideos =()=>{
        const {gamingVideos} = this.state
        return(
            <ThemeContext.Consumer>
                {
                    value=>{
                        const {darkTheme} = value
                        return(
                            <GamingVideosContainer $darkTheme={darkTheme}>
                                {gamingVideos.map(eachVideo =>
                                    <GameVideoItem key={eachVideo.id} videoDetails={eachVideo}/>
                                )}
                            </GamingVideosContainer>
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
                return <FailureView retry={this.getGamingVideos}/>
            case apiStatusConstants.success:
                return <>
                    {this.renderBanner()}
                    {this.renderGamingVideos()}
                </>
            default:
                return null
        }
    }
    
    render(){
        return this.renderView()
    }
}
export default GamingVideos