document.addEventListener('DOMContentLoaded', () => {

  // Year
  document.getElementById('year').textContent = new Date().getFullYear()

  // Elements
  const navbar = document.getElementById('navbar')
  const menuBtn = document.getElementById('menuBtn')
  const mobileMenu = document.getElementById('mobileMenu')
  const contactForm = document.getElementById('contactForm')
  const formStatus = document.getElementById('formStatus')

  // Navbar scroll effect
  let lastScroll = 0
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset
    if (currentScroll > 80) {
      navbar.classList.add('shadow-md')
      navbar.classList.remove('shadow-sm')
      if (currentScroll > lastScroll && currentScroll > 200) {
        navbar.style.transform = 'translateY(-100%)'
      } else {
        navbar.style.transform = 'translateY(0)'
      }
    } else {
      navbar.classList.remove('shadow-md')
      navbar.classList.add('shadow-sm')
      navbar.style.transform = 'translateY(0)'
    }
    lastScroll = currentScroll
  })

  // Mobile menu toggle
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('hidden')
    menuBtn.setAttribute('aria-expanded', !isOpen)
  })

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden')
      menuBtn.setAttribute('aria-expanded', 'false')
    })
  })

  // Form handling
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const submitBtn = contactForm.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML

    submitBtn.disabled = true
    submitBtn.innerHTML = 'Sending... 🐾'
    formStatus.className = 'text-center text-sm'
    formStatus.classList.remove('hidden')

    const formData = new FormData(contactForm)
    const name = formData.get('name')
    const email = formData.get('email')
    const phone = formData.get('phone')
    const message = formData.get('message')

    const mailtoLink = `mailto:meowtelbcd@gmail.com?subject=Booking Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage:\n${message}`
    )}`

    setTimeout(() => {
      window.location.href = mailtoLink
      submitBtn.disabled = false
      submitBtn.innerHTML = originalText
      formStatus.textContent = '✅ Opening your email app...'
      formStatus.classList.remove('hidden')
      formStatus.classList.add('text-green-600', 'font-semibold')
      contactForm.reset()
    }, 800)
  })

  // Scroll animations via Intersection Observer
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  document.querySelectorAll('.card-hover, .testimonial-card, #contact .grid > div:first-child').forEach(el => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(30px)'
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out'
    observer.observe(el)
  })

  // Gallery images lightbox effect
  document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('click', function () {
      const existing = document.querySelector('.lightbox-overlay')
      if (existing) existing.remove()

      const overlay = document.createElement('div')
      overlay.className = 'lightbox-overlay fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 cursor-pointer backdrop-blur-sm'
      overlay.style.animation = 'fadeIn 0.3s ease-out'

      const style = document.createElement('style')
      style.textContent = `
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes zoomIn { from { transform:scale(0.8);opacity:0 } to { transform:scale(1);opacity:1 } }
      `
      document.head.appendChild(style)

      const largeImg = document.createElement('img')
      largeImg.src = this.src
      largeImg.className = 'max-w-[90vw] max-h-[90vh] rounded-2xl shadow-2xl object-contain'
      largeImg.style.animation = 'zoomIn 0.3s ease-out'

      overlay.appendChild(largeImg)
      document.body.appendChild(overlay)

      overlay.addEventListener('click', () => {
        overlay.remove()
        style.remove()
      })

      document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
          overlay.remove()
          style.remove()
          document.removeEventListener('keydown', escHandler)
        }
      })
    })
  })
})
