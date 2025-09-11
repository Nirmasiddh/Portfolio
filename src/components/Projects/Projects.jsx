import React from 'react'
import ProjectCard from './ProjectCard'
import TicTacToe from '../../assets/TicTacToe.png';
import Tourisim from '../../assets/TourisimPlan.png';
import shopingcart from '../../assets/shopingcart.png';
import PasteApp from '../../assets/PasteApp.png';
import Stone from '../../assets/Stone.png';

const Projects = () => {
  return (
    <div id='Projects' className='text-white p-10 md:p-24'>

        <h1 className='text-2xl md:text-4xl text-white font-bold'> Projects</h1>
        
        <div className='py-12 px-8 flex flex-wrap gap-5'>
            <ProjectCard title="Shopping Cart" main="Developed an interactive e-commerce shopping cart with features like product listing, cart management, and dynamic
            price calculation"
            image={shopingcart} 
            codeLink="https://github.com/Nirmasiddh/React_Project/tree/main/Shopping_Cart"
            />

            <ProjectCard title="Tourism-Plan" main="Built a travel planning application allowing users to explore destinations and plan itineraries.
            Integrated interactive maps (if applicable) or dynamic content rendering for destination details"
            image={Tourisim} 
            codeLink="https://github.com/Nirmasiddh/React_Project/tree/main/tourism-plan"
            />

            <ProjectCard title="TicTacToe" 
            main="Tic‑Tac‑Toe Web Game – Developed a browser‑based Tic‑Tac‑Toe game using HTML, CSS, and JavaScript to create an
           interactive, two‑player experience with real‑time game logic, win/draw detection, and responsive"
             image={TicTacToe} 
             codeLink="https://tic-tac-toe-project-nine.vercel.app/"
             />

             <ProjectCard title="Paste App" 
            main="Paste is a smart clipboard manager for Mac and iOS that keeps everything you 
            copy—text, images, links, and files—organized and accessible. With unlimited clipboard history, powerful search, and pinboards for quick access, it helps you work faster and more efficiently"
             image={PasteApp} 
             codeLink="https://paste-app-nirmasiddhs-projects.vercel.app/pastes"
             />

             <ProjectCard title="Rock Paper Scissors" 
            main="Stone-Paper-Scissors is a simple, interactive browser-based game that brings the classic hand game to life in digital form. Built with a clean and minimal user interface, the game allows
             players to compete against the computer by choosing between Stone (Rock), Paper, or Scissors. Each round is decided instantly, 
            with scores updating in real time, making it a quick and fun way to pass the time."
             image={Stone} 
             codeLink="https://stone-paper-scissors-dusky.vercel.app/"
             />
        </div>
    </div>
  )
}

export default Projects