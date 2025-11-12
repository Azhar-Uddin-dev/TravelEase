import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'
import api from '../../config/api'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const MyVehicles = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteLoading, setDeleteLoading] = useState(null)

  useEffect(() => {
    if (user) {
      fetchVehicles()
    }
  }, [user])

  const fetchVehicles = async () => {
    try {
      setLoading(true)
      const res = await api.get(`/vehicles/user/${user.email}`)
      setVehicles(res.data)
    } catch (error) {
      toast.error('Failed to fetch vehicles')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) {
      return
    }

    setDeleteLoading(id)
    try {
      await api.delete(`/vehicles/${id}`)
      toast.success('Vehicle deleted successfully')
      fetchVehicles()
    } catch (error) {
      toast.error('Failed to delete vehicle')
    } finally {
      setDeleteLoading(null)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          My Vehicles
        </h1>
        <Link
          to="/add-vehicle"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Add New Vehicle
        </Link>
      </div>

      {vehicles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle._id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.coverImage}
                  alt={vehicle.vehicleName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'
                  }}
                />
                <div className="absolute top-2 right-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      vehicle.availability === 'Available'
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                  >
                    {vehicle.availability}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {vehicle.vehicleName}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  {vehicle.category} • {vehicle.location}
                </p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  ${vehicle.pricePerDay}
                  <span className="text-sm font-normal text-gray-600 dark:text-gray-400">
                    /day
                  </span>
                </p>
                {vehicle.createdAt && (
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
                    Added: {format(new Date(vehicle.createdAt), 'MMM dd, yyyy')}
                  </p>
                )}
                <div className="flex space-x-2">
                  <Link
                    to={`/vehicles/${vehicle._id}`}
                    className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
                  >
                    View
                  </Link>
                  <Link
                    to={`/update-vehicle/${vehicle._id}`}
                    className="flex-1 text-center bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition text-sm"
                  >
                    Update
                  </Link>
                  <button
                    onClick={() => handleDelete(vehicle._id)}
                    disabled={deleteLoading === vehicle._id}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition text-sm disabled:opacity-50"
                  >
                    {deleteLoading === vehicle._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
            You haven't added any vehicles yet.
          </p>
          <Link
            to="/add-vehicle"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Your First Vehicle
          </Link>
        </div>
      )}
    </div>
  )
}

export default MyVehicles



