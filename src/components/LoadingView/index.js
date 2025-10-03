import Loader from 'react-loader-spinner'
import { LoadingViewContainer } from './styledComponents'

const LoadingView = () => {
  return (
    <LoadingViewContainer>
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </LoadingViewContainer>
  )
}

export default LoadingView
