import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { signUp } from "../services/authService"
import toast from "react-hot-toast"
import axios from "axios"

interface FormData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
}

const Signup = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name) {
      newErrors.name = "Name is required"
    } else if (formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setIsLoading(true)
      try {
        await signUp({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        })
        toast.success("Signup successful! Please login.")
        navigate("/login")
      } catch (error) {
        if (axios.isAxiosError(error)) {
          toast.error(error.message)
        } else {
          toast.error("Something went wrong")
        }
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side: Image or color block */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-tr from-purple-700 via-indigo-700 to-blue-600 justify-center items-center">
        <div className="text-center px-10">
          <h1 className="text-white text-5xl font-extrabold mb-4 tracking-wide">
            Join Us Today!
          </h1>
          <p className="text-purple-200 text-lg">
            Create your free account and start your journey.
          </p>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="flex flex-col justify-center w-full md:w-1/2 px-8 py-12 bg-white shadow-lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center tracking-wide">
          Create Account
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className={`mt-1 block w-full rounded-md px-4 py-2 border ${
                errors.name ? "border-red-500" : "border-gray-300"
              } text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              autoComplete="name"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600 italic">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`mt-1 block w-full rounded-md px-4 py-2 border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              autoComplete="email"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600 italic">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={`mt-1 block w-full rounded-md px-4 py-2 border ${
                errors.password ? "border-red-500" : "border-gray-300"
              } text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              autoComplete="new-password"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600 italic">{errors.password}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-semibold text-gray-700"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              className={`mt-1 block w-full rounded-md px-4 py-2 border ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              } text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              autoComplete="new-password"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600 italic">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md transition duration-300 disabled:opacity-50"
          >
            {isLoading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
