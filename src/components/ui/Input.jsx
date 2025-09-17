import React from 'react'

const Input = ({ 
  label, 
  help, 
  error, 
  className = '', 
  type = 'text',
  ...props 
}) => {
  const inputClasses = `w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
    error 
      ? 'border-red-300 dark:border-red-600' 
      : 'border-gray-300 dark:border-slate-600'
  } ${className}`
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <input 
        type={type}
        className={inputClasses}
        {...props}
      />
      {help && (
        <p className="text-xs text-gray-500 dark:text-gray-400">{help}</p>
      )}
      {error && (
        <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  )
}

export default Input