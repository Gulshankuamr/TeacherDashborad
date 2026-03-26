

import { Navigate } from 'react-router-dom'
import { useAuth }   from '../context/AuthContext'

function PermissionRoute({ children, permission }) {
  const { can } = useAuth()

  // ✅ can() already handles:
  //    - null/undefined permission → true
  //    - accountant permissions check
  if (!can(permission)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default PermissionRoute