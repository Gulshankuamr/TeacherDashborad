// src/pages/profile/AccountantProfileView.jsx
//
// ✅ TEACHER VERSION (file name same rakha — no rename):
//   - /teacher/getTeacherByIdTeacherSide API se data fetch
//   - LocalStorage fallback bhi hai
//   - Teacher-specific fields: subject, class, designation etc.

import { useEffect, useState } from 'react'
import {
  User, Mail, Phone, MapPin, Calendar, Briefcase,
  Building2, Clock, GraduationCap, AlertCircle, BookOpen,
  Loader2, BookUser,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { profileService } from '../../services/profileService'

/* ─── Detail Row ─────────────────────────────────────────────────── */
const DetailRow = ({ icon: Icon, label, value, color = 'text-gray-500' }) => {
  if (!value) return null
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-gray-50">
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-gray-800 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

/* ─── Date formatter ─────────────────────────────────────────────── */
const fmt = (d) => {
  if (!d) return ''
  try {
    return new Date(d).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    })
  } catch { return d }
}

/* ══════════════════════════════════════════════════════════════════ */
const AccountantProfileView = () => {
  const { user: authUser } = useAuth()

  const [profile,  setProfile]  = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      try {
        const res = await profileService.getProfile()

        if (res.success && res.data) {
          setProfile(res.data)
        } else {
          // Fallback: authUser from AuthContext
          setProfile(authUser || {})
          if (!res.success) setError(res.error || 'Could not load profile from server')
        }
      } catch (err) {
        setProfile(authUser || {})
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
          <p className="text-sm text-gray-400">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!profile || !profile.name) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
          <p className="text-gray-700 font-medium mb-1">Profile not available</p>
          <p className="text-gray-500 text-sm">Please logout and login again.</p>
        </div>
      </div>
    )
  }

  // ── Field extraction ─────────────────────────────────────────────
  const name          = profile.name          || ''
  const email         = profile.user_email    || profile.email       || ''
  const phone         = profile.phone         || profile.mobile      || profile.phoneNumber || ''
  const address       = profile.address       || ''
  const department    = profile.department    || ''
  const designation   = profile.designation   || 'Teacher'
  const dob           = profile.dob           || profile.dateOfBirth || ''
  const joinDate      = profile.joinDate      || profile.joiningDate || profile.joining_date || profile.created_at || ''
  const gender        = profile.gender        || ''
  const qualification = profile.qualification || profile.education   || ''
  const subject       = profile.subject       || profile.subjects    || ''
  const className     = profile.class_name    || profile.assigned_class || ''
  const salary        = profile.salary        || ''
  const experience    = profile.experience    || ''

  const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'TC'

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-500 text-sm mt-0.5">Your teacher account information</p>
        </div>

        {/* ── Hero Card ── */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="h-28 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 relative">
            <div
              className="absolute inset-0 opacity-20"
              style={{ backgroundImage: 'repeating-linear-gradient(45deg,transparent,transparent 10px,rgba(255,255,255,.1) 10px,rgba(255,255,255,.1) 20px)' }}
            />
          </div>
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-10 mb-4">
              <div className="w-20 h-20 rounded-2xl bg-blue-500 flex items-center justify-center text-white text-2xl font-black border-4 border-white shadow-lg flex-shrink-0">
                {initials}
              </div>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-100 self-start sm:self-auto">
                🟢 Active
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{name}</h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="flex items-center gap-1.5 text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full font-medium">
                <BookUser className="w-3 h-3" />{designation}
              </span>
              {department && (
                <span className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full">
                  <Building2 className="w-3 h-3" />{department}
                </span>
              )}
              {subject && (
                <span className="flex items-center gap-1.5 text-xs text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                  <BookOpen className="w-3 h-3" />{subject}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Details Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Personal Information */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800">Personal Information</h3>
            </div>
            <DetailRow icon={User}          label="Full Name"     value={name}          color="text-blue-500"    />
            <DetailRow icon={Mail}          label="Email"         value={email}         color="text-indigo-500"  />
            <DetailRow icon={Phone}         label="Phone"         value={phone}         color="text-green-500"   />
            <DetailRow icon={User}          label="Gender"        value={gender}        color="text-pink-500"    />
            <DetailRow icon={Calendar}      label="Date of Birth" value={fmt(dob)}      color="text-purple-500"  />
            <DetailRow icon={MapPin}        label="Address"       value={address}       color="text-red-500"     />
            <DetailRow icon={GraduationCap} label="Qualification" value={qualification} color="text-amber-500"   />
          </div>

          {/* Employment Details */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-800">Employment Details</h3>
            </div>
            <DetailRow icon={BookUser}   label="Designation"    value={designation}                  color="text-blue-500"    />
            <DetailRow icon={Building2}  label="Department"     value={department}                   color="text-cyan-500"    />
            <DetailRow icon={BookOpen}   label="Subject"        value={subject}                      color="text-indigo-500"  />
            <DetailRow icon={GraduationCap} label="Class"       value={className}                    color="text-violet-500"  />
            <DetailRow icon={Clock}      label="Joining Date"   value={fmt(joinDate)}                color="text-teal-500"    />
            <DetailRow icon={Briefcase}  label="Experience"     value={experience ? `${experience} years` : ''} color="text-orange-500" />
            <DetailRow icon={Briefcase}  label="Salary"         value={salary ? `₹${salary}` : ''}  color="text-emerald-500" />
          </div>
        </div>

        {/* Error note if fallback used */}
        {error && (
          <div className="flex items-center gap-2 p-4 bg-yellow-50 border border-yellow-100 rounded-xl text-yellow-700 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>Showing cached data. Server: {error}</span>
          </div>
        )}

        {/* Info note */}
        <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-600 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>To update your profile details, please contact your school administrator.</span>
        </div>

      </div>
    </div>
  )
}

export default AccountantProfileView