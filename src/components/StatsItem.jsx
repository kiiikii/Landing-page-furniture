import React from 'react'

export default function StatsItem({value, label}) {
  return (
    <div className="flex flex-col items-center justify-center p-4 gap-1">
      {/* value */}
      <span className="text-white text-3xl md:text-4xl font-semibold leading-[120%] text-center capitalize">
        {value}
      </span>

      {/* label */}
      <span className="text-white text-sm md:text-xl font-normal leading-[130%] text-center opacity-80 max-w-[112px">
        {label}
      </span>
    </div>
  )
}
