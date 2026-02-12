;(() => {
const SUPABASE_URL = 'https://tzzgtvbvyeoittwrtztl.supabase.co'
const SUPABASE_KEY = 'sb_publishable_kbW9cbIcGxIFm-mZAkyVxg_i16mVuGD'
const supabase =
  window.__supabaseClient ||
  (window.__supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  ))

const yesBtn = document.getElementById('yesBtn')
const noBtn = document.getElementById('noBtn')
const screenQuestion = document.getElementById('screen-question')
const screenYes = document.getElementById('screen-yes')
const mediaArea = document.getElementById('mediaArea')
const resetBtn = document.getElementById('resetBtn')
const introLine = document.getElementById('introLine')
const subLine = document.getElementById('subLine')
const basePhoto = document.getElementById('basePhoto')
const finalPhoto = document.getElementById('finalPhoto')
const finalMessage = document.getElementById('finalMessage')
const errorBox = document.getElementById('error')

const noPhrases = [
  'Are you sure?',
  'Pretty please 🥺',
  'I love you 💕',
  'Don’t break my heart 💔',
  'Just say yes 😭',
  'PLEASEEE 💖',
  'I’m gonna cry 😢',
  'Babe, please?',
  'Give me a chance 💘',
  'You’re my favorite 💞',
  'Say yes, cutie 😘',
  'Be mine? 💗',
  'No takesies backsies 🙈',
  'I brought snacks 🍓',
  'One little yes 🙏',
  'My heart says yes 💓',
]

let noClickCount = 0
let yesScale = 1
let photoList = []
let photoIndex = 0

const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)]

const addPhoto = () => {
  if (photoList.length === 0) return
  const img = document.createElement('img')
  img.src = photoList[photoIndex % photoList.length]
  photoIndex += 1
  img.alt = 'Us'
  img.className = 'photo'
  mediaArea.appendChild(img)

  const photos = mediaArea.querySelectorAll('.photo:not(.base-photo)')
  if (photos.length > 3) {
    photos[0].remove()
  }
}

const moveNoButton = () => {
  const offsetX = Math.floor(Math.random() * 30) - 15
  const offsetY = Math.floor(Math.random() * 20) - 10
  noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`
}

const growYesButton = () => {
  yesScale += 0.18
  yesBtn.style.transform = `scale(${yesScale})`
}

const updateNoText = () => {
  const phrase = noPhrases[noClickCount % noPhrases.length]
  noBtn.textContent = phrase
}

const hapticFeedback = (btn) => {
  btn.classList.add('pulse')
  setTimeout(() => btn.classList.remove('pulse'), 200)
}

noBtn.addEventListener('click', () => {
  noClickCount += 1
  if (noClickCount === 1) {
    introLine.style.display = 'none'
    subLine.style.display = 'none'
  }
  updateNoText()
  growYesButton()
  moveNoButton()
  addPhoto()
  hapticFeedback(noBtn)

  if (yesScale > 2.4) {
    yesBtn.style.width = '90%'
  }
})

yesBtn.addEventListener('click', () => {
  screenQuestion.classList.add('hidden')
  screenYes.classList.remove('hidden')
  hapticFeedback(yesBtn)
})

resetBtn.addEventListener('click', () => {
  screenYes.classList.add('hidden')
  screenQuestion.classList.remove('hidden')
  noClickCount = 0
  yesScale = 1
  yesBtn.style.transform = 'scale(1)'
  yesBtn.style.width = '70%'
  noBtn.textContent = 'NO'
  noBtn.style.transform = 'translate(0, 0)'
  introLine.style.display = ''
  subLine.style.display = ''
  const extraPhotos = mediaArea.querySelectorAll('.photo:not(.base-photo)')
  extraPhotos.forEach((photo) => photo.remove())
})

const getSlug = () => {
  const path = window.location.pathname
  if (path.startsWith('/v/')) return decodeURIComponent(path.split('/v/')[1])
  return new URLSearchParams(window.location.search).get('slug')
}

const loadPage = async () => {
  const slug = getSlug()
  if (!slug) {
    errorBox.textContent = 'Missing link.'
    errorBox.classList.remove('hidden')
    return
  }

  const { data, error } = await supabase
    .from('valentines')
    .select('opening_message, final_message, photos')
    .eq('slug', slug)
    .single()

  if (error || !data) {
    errorBox.textContent = 'This link is invalid or expired.'
    errorBox.classList.remove('hidden')
    return
  }

  introLine.textContent = data.opening_message
  finalMessage.textContent = data.final_message
  photoList = Array.isArray(data.photos) ? data.photos : []
  photoIndex = 0

  if (photoList.length > 0) {
    basePhoto.src = photoList[0]
    finalPhoto.src = photoList[1] || photoList[0]
  }
}

loadPage()
})()
