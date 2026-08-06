import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

gsap.defaults({
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  duration: 1,
})

export { gsap, ScrollTrigger }
