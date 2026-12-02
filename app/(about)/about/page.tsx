import Title from '@/components/Title'
import Link from 'next/link'
import Faqs from './faqs'

const AboutPage = () => {
  return (
    <div className="relative">
      <header className="p-8 bg-faded-dark-blue">
        <h2 className="text-6xl flex justify-end mb-8"><Title /></h2>
      </header>
      <img className="absolute top-0 -z-10 h-screen w-auto" src="/backgrounds/learn-more-bg.png" />

      <div className="flex flex-wrap w-full gap-6 p-4 md:p-8">
        <div className="md:basis-[calc(50%-12px)] p-4 md:p-12">
          <h1 className="text-4xl mb-4 font-bold">About the site</h1>
          <p className="mb-6">Tie in was made in response to being sick of finding out
            about community events, markets, gallery openings etc,
            four days after they happen.</p>
          <p className="mb-6">This site has no ads and is an alternative to for-profit
            social media sites.</p>
          <p>It:</p>
          <div className="pl-6 mb-6">
            <p>&#x2022; aims to connect individuals to community groups,
              small businesses, galleries and local events</p>
            <p>&#x2022; promoting getting out of the house and going to things
              in your community!</p>
            <p>&#x2022; has no ads, no monetary incentivisation and no
              investments in dodgy places!</p>
          </div>
        </div>

        <div className="md:basis-[calc(50%-12px)] p-4 md:p-12">
          <Faqs />
        </div>
        <div className="w-full text-right">Tie in was designed on Wurundjeri Country by Alex and written in Sweden by his uncle Rob!</div>
      </div>
    </div>
  )
}

export default AboutPage