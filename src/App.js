import { Component } from "react";
import {Switch, Route, withRouter} from 'react-router-dom'
import './index.css'
import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import ThemeContext from "./context/ThemeContext";
import NotFound from "./components/NotFound";
import ActiveRouteContext from "./context/ActiveRouteContext";
import VideoItemDetails from "./components/VideoItemDetails";
import { AppContainer, HeaderContainer, HomeSidebarAndContentContainer,SidebarContainer, ContentContainer } from "./styledComponents";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TrendingVideos from "./components/TrendingVideos";
import SavedVideosContext from "./context/SavedVideosContext";
import GamingVideos from "./components/GamingVideos";
import SavedVideos from "./components/SavedVideos";

class App extends Component{
  state={
    darkTheme: false,
    activeRoute: '/',
    savedVideos: []
  }

  routes = ['/', '/trending','/gaming', '/saved-videos']
  componentDidMount() {
    // ✅ set initial route when app mounts
    const currentPath = window.location.pathname
    if(this.routes.includes(currentPath)){
      this.setState({ activeRoute: window.location.pathname })
    }
    // ✅ listen for back/forward navigation
    window.addEventListener('popstate', this.handlePopState)
  }

  componentWillUnmount() {
    window.removeEventListener('popstate', this.handlePopState)
  }

  handlePopState = () => {
    const currentPath = window.location.pathname
    // console.log(currentPath)
    if(this.routes.includes(currentPath)){
      if (this.state.activeRoute !== currentPath) {
        this.setState({ activeRoute: currentPath })
      }
    }
  }

  componentDidUpdate(prevProps) {
  const currentPath = this.props.location.pathname
  // 🔥 Only update if pathname changed AND it's in our allowed list
  if (
    prevProps.location.pathname !== currentPath &&
    this.routes.includes(currentPath) &&
    this.state.activeRoute !== currentPath
  ) {
    this.setState({ activeRoute: currentPath })
  }
}

  toggleTheme = ()=>{
    this.setState(prevState=>({
      darkTheme: ! prevState.darkTheme
    }))
  }

  changeActiveRoute = route =>{
    this.setState({
      activeRoute: route
    })
  }

  addToSavedVideos = (videoDetails) => {
    this.setState(prevState => ({
      savedVideos: [...prevState.savedVideos, videoDetails]  
    }))
  }

  removeFromSavedVideos = (id) => {
    this.setState(prevState => ({
      savedVideos: prevState.savedVideos.filter(eachVideo => eachVideo.id !== id) 
    }))
  }

  render(){
    const {darkTheme, activeRoute, savedVideos}= this.state
    const { pathname } = this.props.location  // ✅ Get current path

  const isLoginPage = pathname === '/login'  // ✅ Check if login page
    return(
      <SavedVideosContext.Provider value={
        {
          savedVideos,
          removeFromSavedVideos: this.removeFromSavedVideos,
          addToSavedVideos: this.addToSavedVideos
        }
      }>
        <ActiveRouteContext.Provider value={
          {
            activeRoute,
            changeActiveRoute: this.changeActiveRoute
          }
        }>
          <ThemeContext.Provider value={
            {
              darkTheme,
              toggleTheme: this.toggleTheme
            }
          }>
            {/* <BrowserRouter> */}
              
              <ThemeContext.Consumer>
                  {
                      value =>{
                          const {darkTheme} = value
                          
                          return(
                              <AppContainer $darkTheme={darkTheme}>
                                {!isLoginPage&&(
                                  <HeaderContainer>
                                      <Header/>
                                  </HeaderContainer>
                                )}
                                  <HomeSidebarAndContentContainer>
                                    {!isLoginPage &&(
                                      <SidebarContainer>
                                          <Sidebar/>
                                      </SidebarContainer>
                                    )}
                                      <ContentContainer>
                                          <Switch>
                                            <Route exact path='/login' component={LoginForm}/>
                                            <ProtectedRoute exact path='/' component={Home}/>
                                            <ProtectedRoute exact path='/videos/:id' component={VideoItemDetails}/>
                                            <ProtectedRoute exact path='/trending' component={TrendingVideos}/>
                                            <ProtectedRoute exact path='/gaming' component={GamingVideos}/>
                                            <ProtectedRoute exact path='/saved-videos' component={SavedVideos}/>
                                            {/* <Route exact path='/not-found' component={NotFound}/>
                                            <Redirect to='/not-found'/> */}
                                            <Route component={NotFound}/>
                                          </Switch>
                                      </ContentContainer>
                                  </HomeSidebarAndContentContainer>
                              </AppContainer>
                          )
                      }
                  }
              </ThemeContext.Consumer>
            {/* </BrowserRouter> */}
          </ThemeContext.Provider>
        </ActiveRouteContext.Provider>
      </SavedVideosContext.Provider>
    )
  }
}
export default withRouter(App)