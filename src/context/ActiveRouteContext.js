import React from 'react'

const ActiveRouteContext = React.createContext({
    activeRoute: '/home',
    changeActiveRoute: ()=>{}
})

export default ActiveRouteContext