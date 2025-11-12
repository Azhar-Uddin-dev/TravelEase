import { Routes, Route } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import MainLayout from '../layout/MainLayout'
import Home from '../pages/Home/Home'
import AllVehicles from '../pages/AllVehicles/AllVehicles'
import VehicleDetails from '../pages/VehicleDetails/VehicleDetails'
import AddVehicle from '../pages/AddVehicle/AddVehicle'
import MyVehicles from '../pages/MyVehicles/MyVehicles'
import UpdateVehicle from '../pages/UpdateVehicle/UpdateVehicle'
import MyBookings from '../pages/MyBookings/MyBookings'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import NotFound from '../pages/NotFound/NotFound'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="vehicles" element={<AllVehicles />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route
          path="vehicles/:id"
          element={
            <PrivateRoute>
              <VehicleDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="add-vehicle"
          element={
            <PrivateRoute>
              <AddVehicle />
            </PrivateRoute>
          }
        />
        <Route
          path="my-vehicles"
          element={
            <PrivateRoute>
              <MyVehicles />
            </PrivateRoute>
          }
        />
        <Route
          path="update-vehicle/:id"
          element={
            <PrivateRoute>
              <UpdateVehicle />
            </PrivateRoute>
          }
        />
        <Route
          path="my-bookings"
          element={
            <PrivateRoute>
              <MyBookings />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes



