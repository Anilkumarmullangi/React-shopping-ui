import React,{useState} from 'react'
import Header from '../Header'
import Banner from '../Banner'
import Footer from '../Footer'
import Collection from '../Collection'
import WomenCollection from '../WomenCollection'

import {Gents,Ladies} from '../../data'

const Mainpage = () => {

    const[gentsFashion,setGentsFashion]=useState(Gents)
    const[ladiesFashion,setLadiesFashion]=useState(Ladies)
  return (
    <div>
        <Header/>
        <Banner/>
        <Collection gentsFashion={gentsFashion}/>
        <WomenCollection ladiesFashion={ladiesFashion}/>
        <Footer/>
        
    </div>
  )
}

export default Mainpage