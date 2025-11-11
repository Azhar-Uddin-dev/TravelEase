import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../../config/api'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import Hero3D from '../../components/Hero3D/Hero3D'

const Home = () => {
  const [latestVehicles, setLatestVehicles] = useState([])
  const [topVehicles, setTopVehicles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [latestRes, topRes] = await Promise.all([
        api.get('/vehicles/latest'),
        api.get('/vehicles/top-rated')
      ])
      setLatestVehicles(latestRes.data)
      setTopVehicles(topRes.data)
    } catch (error) {
      console.error('Error fetching vehicles:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[560px] flex items-center overflow-hidden">
        <Hero3D />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white py-20">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight"
            >
              Stellar performance. Exceptional comfort. Unbeatable affordability.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mt-5 text-lg md:text-xl text-slate-200"
            >
              Anchor your journeys with TravelEase. Book premium vehicles with $0 down, flexible terms, and 24/7 support.
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/vehicles" className="button-primary bg-sky-500 hover:bg-sky-600">
                Explore Vehicles
              </Link>
              <Link to="/register" className="button-outline">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
  <div className="container mx-auto px-4">
    <h2 className="section-title text-3xl font-bold text-center mb-2 dark:text-white">
      Why TravelEase?
    </h2>
    <p className="section-sub text-center text-gray-600 dark:text-gray-300 mb-10">
      Because vehicle booking should be simple and look good.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        {
          title: 'Maximum Savings',
          desc: 'Enjoy transparent pricing and best-in-class daily rates.'
        },
        {
          title: 'Dedicated Support',
          desc: 'An in-house team supports you at every stage of your trip.'
        },
        {
          title: 'Modern Fleet',
          desc: 'Sleek, well-maintained vehicles with premium features.'
        },
        {
          title: 'Real-time Tracking',
          desc: 'Advanced monitoring for peace of mind on the road.'
        }
      ].map((f, index) => (
        <div
          key={f.title}
          className="rounded-xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800 
                     transform transition duration-500 hover:shadow-xl hover:scale-105
                     opacity-0 translate-y-8 animate-fade-in"
          style={{ animationDelay: `${index * 150}ms` }}
        >
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{f.title}</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{f.desc}</p>
        </div>
      ))}
    </div>
  </div>

  <style jsx>{`
    @keyframes fade-in {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fade-in 0.6s forwards;
    }
  `}</style>
</section>


      {/* Latest Vehicles Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
  <div className="container mx-auto px-4">
    <h2 className="section-title text-3xl font-bold text-center mb-10 dark:text-white">
      Latest Vehicles
    </h2>

    {latestVehicles.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestVehicles.map((vehicle, index) => (
          <div
            key={vehicle._id}
            className="transform transition duration-500 hover:scale-105 hover:shadow-xl opacity-0 translate-y-6 animate-fade-in"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <VehicleCard vehicle={vehicle} />
          </div>
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-600 dark:text-gray-400">
        No vehicles available at the moment.
      </p>
    )}
  </div>

  <style jsx>{`
    @keyframes fade-in {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fade-in 0.6s forwards;
    }
  `}</style>
</section>


      {/* Top Rated Vehicles Section */}
      {topVehicles.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="section-title">Top Rated Vehicles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topVehicles.map((vehicle) => (
                <VehicleCard key={vehicle._id} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-sub">Verified reviews — honest feedback from our valued customers.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Robert S.',
                text: 'The experience has been very positive. Easy process and great support.'
              },
              {
                name: 'Matthew S.',
                text: 'Very easy to work with, and the process was an absolute breeze.'
              },
              {
                name: 'Lauren K.',
                text: 'Highly recommended. Very responsive & quick turnaround time.'
              }
            ].map((t) => (
              <div key={t.name} className="rounded-xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800">
                <p className="text-slate-700 dark:text-slate-300">“{t.text}”</p>
                <div className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-sky-600 to-sky-800">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold">Get a Free Quote Today</h2>
          <p className="mt-3 text-slate-100">Contact us to see how we can make your next trip simpler and more affordable.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link to="/register" className="button-primary bg-white text-sky-700 hover:bg-slate-100">Get a Free Quote</Link>
            <Link to="/vehicles" className="button-outline bg-transparent border-white text-white hover:bg-white/10">Browse Vehicles</Link>
          </div>
        </div>
      </section>

      {/* Top Categories Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Top Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Sedan', 'SUV', 'Electric', 'Van'].map((category) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md text-center cursor-pointer hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {category}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title">About TravelEase</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              TravelEase is your trusted platform for vehicle booking and trip management. We connect vehicle owners with travelers, making it easy to find the perfect vehicle for your journey.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

