import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'


export default function App() {
  return (
<main className="container mx-auto px-4 py-12">
<div className='max-w2xl'>
  <h1 className='text-5xl font-bold text-(--text) mb-6'>
    welkom bij mijn portofolio
    </h1>

    <p className="text-lg text-(--muted) leading-relaxed mb-8">
          Dit portfolio is gebouwd met React, Vite en Tailwind CSS v4.
        </p>
<div className="bg-(--surface) border border-(--bordercolor) rounded-lg p-6">
          <div className="text-sm text-(--muted) space-y-1">
            <p>✔ Tailwind actief</p>
            <p>✔ Thema geladen</p>
            <p>✔ Eerste UI werkt</p>
          </div>
        </div> 
</div>
</main>
  );
}