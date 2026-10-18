import React from 'react'

type TechnologyProps ={
    name : string,
    icon? : string
}

export default function Technology({name,icon} : TechnologyProps){
    return (
      <div className={`flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 py-1.5 pr-3 sm:pr-4 transition-colors duration-200 hover:border-sky-400/60 ${icon ? "pl-1.5" : "pl-3 sm:pl-4 min-h-11 sm:min-h-12"}`}>
        {icon && (
          <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-white">
            <img src={icon} alt="" className="h-5 w-5 sm:h-6 sm:w-6 object-contain" />
          </span>
        )}
        <span className="text-sm sm:text-base font-medium text-slate-200">{name}</span>
      </div>
    );
}
