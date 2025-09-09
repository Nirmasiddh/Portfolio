import React from 'react'
import ProjectCard from './ProjectCard'
import TicTacToe from '../../assets/TicTacToe.png';
import Tourisim from '../../assets/TourisimPlan.png';
import shopingcart from '../../assets/shopingcart.png';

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
             codeLink="https://github.com/Nirmasiddh/TicTacToe-project"
             />
        </div>
    </div>
  )
}

export default Projects