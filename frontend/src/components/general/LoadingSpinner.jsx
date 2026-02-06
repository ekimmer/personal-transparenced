import React from 'react'
import loadingIcon from '../../assets/icons/loading.svg'

const LoadingSpinner = ({
  className = '',
  size = 'w-8 h-8',
  offsetClassName = 'translate-y-8'
}) => {
  return (
    <div className={`flex items-center justify-center select-none ${className}`}>
      <img
        src={loadingIcon}
        alt="Loading..."
        className={`${size} ${offsetClassName} animate-spin`}
        style={{ filter: 'brightness(0)' }}
      />
    </div>
  )
}

export default LoadingSpinner

