import React from 'react'
import ThemeContext from '../../context/ThemeContext'
import { FailureViewContainer, FailureViewDescription, FailureViewHeading, FailureViewImage, FailureViewRetryButton } from './styledComponents'

const FailureView = props => {
    const {retry} = props
    const onRetry = ()=>{
        retry()
    }
    return(
        <ThemeContext.Consumer>
            {
                value=>{
                    const {darkTheme}= value
                    const failureViewImageUrl = darkTheme? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png' :'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                    return(
                        <FailureViewContainer $darkTheme={darkTheme}>
                            <FailureViewImage src={failureViewImageUrl} alt='failureView image'/>
                            <FailureViewHeading $darkTheme={darkTheme}>
                                Oops! Something Went Wrong
                            </FailureViewHeading>
                            <FailureViewDescription $darkTheme={darkTheme}>
                                We are having some trouble to complete Your request. Please try again.
                            </FailureViewDescription>
                            <FailureViewRetryButton type='button' onClick={onRetry} $darkTheme={darkTheme}>
                                Retry
                            </FailureViewRetryButton>
                        </FailureViewContainer>
                    )
                }
            }
        </ThemeContext.Consumer>
    )
}

export default FailureView
