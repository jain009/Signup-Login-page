// LoginForm.jsx
import React from 'react';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-cyan-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Login</h2>

        <form>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="JohnDoh@gmail.com"
              className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="abcd@gmail.com"
              className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 border border-blue-500 text-blue-600 rounded-md hover:bg-blue-50 transition"
          >
            Login using Email and password
          </button>

          <div className="text-center my-4 text-gray-500">or</div>

          <button
            type="button"
            className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Signin using Google
          </button>

          <p className="mt-6 text-center text-sm text-gray-700">
            or Don't have account? <a href="#" className="text-blue-600 hover:underline">click here</a>
          </p>
        </form>
      </div>
    </div>
  );
}
