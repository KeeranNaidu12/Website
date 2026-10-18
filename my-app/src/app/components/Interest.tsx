import React from 'react'

type InterestProps = {
    name: string,
    description: string,
    icon: React.ReactNode
}

export default function Interest({name, description, icon} : InterestProps){
    return (
      <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 transition-colors duration-200 hover:border-sky-400/60">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            {icon}
          </svg>
        </span>
        <h3 className="mt-4 text-lg font-semibold text-slate-100">{name}</h3>
        <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-400">{description}</p>
      </div>
    );
}
