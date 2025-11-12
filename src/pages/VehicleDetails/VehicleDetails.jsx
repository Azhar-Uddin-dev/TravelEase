import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'
import api from '../../config/api'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const VehicleDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [vehicle, setVehicle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bookingLoading, setBookingLoading] = useState(false)

  useEffect(() => {
    fetchVehicle()
  }, [id])

  const fetchVehicle = async () => {
    try {
      setLoading(true)
      const res = await api.get(`/vehicles/${id}`)
      setVehicle(res.data)
    } catch (error) {
      toast.error('Failed to fetch vehicle details')
      navigate('/vehicles')
    } finally {
      setLoading(false)
    }
  }

  const handleBooking = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (vehicle.availability === 'Booked') {
      toast.error('This vehicle is already booked')
      return
    }

    setBookingLoading(true)
    try {
      await api.post('/bookings', {
        vehicleId: id,
        userEmail: user.email,
        userName: user.displayName || user.email
      })
      toast.success('Vehicle booked successfully!')
      fetchVehicle() // Refresh vehicle data
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to book vehicle')
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (!vehicle) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Vehicle not found
        </p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="h-96 overflow-hidden">
            <img
              src={vehicle.coverImage}
              alt={vehicle.vehicleName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x600?text=No+Image'
              }}
            />
          </div>

          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {vehicle.vehicleName}
              </h1>
              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  vehicle.availability === 'Available'
                    ? 'bg-green-500 text-white'
                    : 'bg-red-500 text-white'
                }`}
              >
                {vehicle.availability}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <span className="font-semibold">Category:</span> {vehicle.category}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <span className="font-semibold">Location:</span> {vehicle.location}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <span className="font-semibold">Owner:</span> {vehicle.owner}
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  ${vehicle.pricePerDay}
                  <span className="text-lg font-normal text-gray-600 dark:text-gray-400">
                    /day
                  </span>
                </p>
                {vehicle.createdAt && (
                  <p className="text-gray-600 dark:text-gray-400">
                    <span className="font-semibold">Added:</span>{' '}
                    {format(new Date(vehicle.createdAt), 'MMMM dd, yyyy')}
                  </p>
                )}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Description
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            <button
              onClick={handleBooking}
              disabled={bookingLoading || vehicle.availability === 'Booked'}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {bookingLoading
                ? 'Booking...'
                : vehicle.availability === 'Booked'
                ? 'Already Booked'
                : 'Book Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VehicleDetails



