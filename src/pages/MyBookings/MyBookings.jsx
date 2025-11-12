import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'
import api from '../../config/api'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const MyBookings = () => {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchBookings()
    }
  }, [user])

  const fetchBookings = async () => {
    try {
      setLoading(true)
      const res = await api.get(`/bookings/${user.email}`)
      setBookings(res.data)
    } catch (error) {
      toast.error('Failed to fetch bookings')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        My Bookings
      </h1>

      {bookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
            >
              {booking.vehicle ? (
                <>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={booking.vehicle.coverImage}
                      alt={booking.vehicle.vehicleName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <span className="px-3 py-1 bg-blue-500 text-white rounded-full text-xs font-semibold">
                        {booking.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                      {booking.vehicle.vehicleName}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                      {booking.vehicle.category} • {booking.vehicle.location}
                    </p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      ${booking.vehicle.pricePerDay}
                      <span className="text-sm font-normal text-gray-600 dark:text-gray-400">
                        /day
                      </span>
                    </p>
                    {booking.createdAt && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
                        Booked on: {format(new Date(booking.createdAt), 'MMM dd, yyyy')}
                      </p>
                    )}
                    <Link
                      to={`/vehicles/${booking.vehicle._id}`}
                      className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                      View Vehicle
                    </Link>
                  </div>
                </>
              ) : (
                <div className="p-4">
                  <p className="text-gray-600 dark:text-gray-400">
                    Vehicle information not available
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
            You haven't made any bookings yet.
          </p>
          <Link
            to="/vehicles"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Browse Vehicles
          </Link>
        </div>
      )}
    </div>
  )
}

export default MyBookings



