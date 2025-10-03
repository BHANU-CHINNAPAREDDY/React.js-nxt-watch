import React from "react";

const SavedVideosContext = React.createContext({
    savedVideos:[],
    addToSavedVideos:()=>{},
    removeFromSavedVideos:()=>{}
})

export default SavedVideosContext