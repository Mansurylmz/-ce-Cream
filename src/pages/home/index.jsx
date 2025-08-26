import React from 'react'
import Hero from '../../components/hero'
import CardButton from '../../components/button/cardButton'
import TrendButton from '../../components/button/trerndButton'
import List from '../../components/list'

const Home = () => {
  return (
    <div className='relative'>
        <Hero/>
        <CardButton/>
        <TrendButton/>
        <List/>
    </div>
  )
}

export default Home