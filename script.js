const yesBtn = document.getElementById('yesBtn')
const noBtn = document.getElementById('noBtn')
const screenQuestion = document.getElementById('screen-question')
const screenYes = document.getElementById('screen-yes')
const mediaArea = document.getElementById('mediaArea')
const resetBtn = document.getElementById('resetBtn')
const introLine = document.getElementById('introLine')
const subLine = document.getElementById('subLine')

// Easy-to-edit phrases and image list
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
  'No refund sorry 🍓',
  'One little yes 🙏',
  'My heart says yes 💓',
]

const photoList = [
  'images/us-01.jpg',
  'images/us-02.jpg',
  'images/us-03.jpg',
  'images/us-04.jpg',
  'images/us-05.jpg',
  'images/us-06.jpg',
  'images/us-07.jpg',
  'images/us-08.jpg',
  'images/us-09.jpg',
  'images/us-10.jpg',
  'images/us-11.jpg',
  'images/us-12.jpg',
  'images/us-13.jpg',
  'images/us-14.jpg',
  'images/us-15.jpg',
  'images/us-16.jpg',
  'images/us-17.jpg',
  'images/us-18.jpg',
  'images/us-19.jpg',
  'images/us-20.jpg',
  'images/us-21.jpg',
  'images/us-22.jpg',
  'images/us-23.jpg',
  'images/us-24.jpg',
  'images/us-25.jpg',
  'images/us-26.jpg',
  'images/us-27.jpg',
  'images/us-28.jpg',
  'images/us-29.jpg',
  'images/us-30.jpg',
]

let noClickCount = 0
let yesScale = 1

const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)]

const addPhoto = () => {
  const img = document.createElement('img')
  img.src = randomFrom(photoList)
  img.alt = 'Us'
  img.className = 'photo'
  mediaArea.appendChild(img)

  // Remove older photos so the area doesn't overflow too much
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

  // If YES is huge, make it easier to tap.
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
