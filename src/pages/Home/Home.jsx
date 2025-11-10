import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../../config/api'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'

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
      {/* Banner Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              TravelEase
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Your Journey, Your Way - Book Your Perfect Vehicle
            </p>
            <Link
              to="/vehicles"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
            >
              Explore All Vehicles
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Latest Vehicles Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Latest Vehicles
          </h2>
          {latestVehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestVehicles.map((vehicle) => (
                <VehicleCard key={vehicle._id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600 dark:text-gray-400">
              No vehicles available at the moment.
            </p>
          )}
        </div>
      </section>

      {/* Top Rated Vehicles Section */}
      {topVehicles.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Top Rated Vehicles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topVehicles.map((vehicle) => (
                <VehicleCard key={vehicle._id} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Top Categories Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Top Categories
          </h2>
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

      {/* About TravelEase Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
              About TravelEase
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              TravelEase is your trusted platform for vehicle booking and trip
              management. We connect vehicle owners with travelers, making it
              easy to find the perfect vehicle for your journey. Whether you need
              a sedan for city travel, an SUV for adventure, or an electric
              vehicle for eco-friendly trips, we've got you covered.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

