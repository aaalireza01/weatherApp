import { StrictMode, useState, Fragment } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { MainBody } from './mainBody'
import { Provider } from 'react-redux'
import { store } from './redux/store'

const root=createRoot(document.getElementById('root'))

export const App = function(){
    return(
        <Provider store={store}>
            <Fragment>
                <MainBody/>
            </Fragment>
        </Provider>
    )
}

root.render(<App/>);