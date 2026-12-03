
import './style.css'
import { Navbar } from './components/Navbar.js'
import { Hero } from './components/Hero.js'
import { Materials } from './components/Materials.js'
import { LearningFlow } from './components/LearningFlow.js'
import { ARSection } from './components/ARSection.js'
import { About } from './components/About.js'
import { Footer } from './components/Footer.js'

document.querySelector('#app').innerHTML = `
  ${Navbar()}
  ${Hero()}
  ${Materials()}
  ${LearningFlow()}
  ${ARSection()}
  ${About()}
  ${Footer()}
`
