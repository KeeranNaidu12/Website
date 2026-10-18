import React from 'react'

type ProjectProps ={
    name : string,
    image : string,
    description: string,
    date: string,
    github?: string,
    link?: string
    tech: string[],
}

export default function Project({name,image,description,date,github,link, tech} : ProjectProps){
    return (
      <div className="flex flex-col rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-7 gap-4 sm:gap-5 transition-colors duration-300 hover:border-sky-400/60">
        <div className="flex items-center justify-center rounded-xl bg-slate-900/60 p-4">
          <img
            src={image}
            alt={name}
            className="h-40 sm:h-52 md:h-60 w-auto max-w-full object-contain"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-100">{name}</h2>
          <span className="self-start shrink-0 rounded-full bg-sky-500/15 px-3 py-1 text-sm sm:text-base font-semibold text-sky-300">{date}</span>
        </div>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
        <ul className='flex flex-wrap gap-2'>
          {tech.map((tech =>
            <li
              key={tech}
              className="rounded-full bg-sky-500/15 text-sky-300 text-xs sm:text-sm font-medium px-3 py-1"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm sm:text-base font-medium px-3 sm:px-4 py-2 sm:py-2.5 transition-colors"
            >
              Live Demo
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm sm:text-base font-medium px-3 sm:px-4 py-2 sm:py-2.5 transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    );
}
