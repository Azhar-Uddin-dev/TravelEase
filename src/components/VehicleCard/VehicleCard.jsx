import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const VehicleCard = ({ vehicle }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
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
          {vehicle.category}
        </p>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
          📍 {vehicle.location}
        </p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${vehicle.pricePerDay}
            <span className="text-sm font-normal text-gray-600 dark:text-gray-400">
              /day
            </span>
          </span>
        </div>
        {vehicle.createdAt && (
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
            Added: {format(new Date(vehicle.createdAt), 'MMM dd, yyyy')}
          </p>
        )}
        <Link
          to={`/vehicles/${vehicle._id}`}
          className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  )
}

export default VehicleCard



