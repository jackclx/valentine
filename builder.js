;(() => {
const SUPABASE_URL = 'https://tzzgtvbvyeoittwrtztl.supabase.co'
const SUPABASE_KEY = 'sb_publishable_kbW9cbIcGxIFm-mZAkyVxg_i16mVuGD'
const supabase =
  window.__supabaseClient ||
  (window.__supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  ))

const MAX_PHOTOS = 10

const openingMessage = document.getElementById('openingMessage')
const finalMessage = document.getElementById('finalMessage')
const photoInput = document.getElementById('photoInput')
const photoPreview = document.getElementById('photoPreview')
const photoHint = document.getElementById('photoHint')
const generateBtn = document.getElementById('generateBtn')
const result = document.getElementById('result')

let selectedFiles = []

const renderPreview = () => {
  photoPreview.innerHTML = ''
  selectedFiles.slice(0, MAX_PHOTOS).forEach((file) => {
    const img = document.createElement('img')
    img.src = URL.createObjectURL(file)
    img.alt = 'Preview'
    photoPreview.appendChild(img)
  })
  photoHint.textContent = `${Math.min(selectedFiles.length, MAX_PHOTOS)} of ${MAX_PHOTOS} selected`
}

photoInput.addEventListener('change', (event) => {
  selectedFiles = Array.from(event.target.files || []).slice(0, MAX_PHOTOS)
  renderPreview()
})

const randomSlug = () => Math.random().toString(36).slice(2, 8)

const compressImage = (file, maxSize = 1600, quality = 0.82) =>
  new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()

    reader.onload = () => {
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const width = Math.round(img.width * scale)
        const height = Math.round(img.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)

        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error('Image compression failed.'))
            resolve(blob)
          },
          'image/jpeg',
          quality
        )
      }
      img.onerror = () => reject(new Error('Image load failed.'))
      img.src = reader.result
    }

    reader.onerror = () => reject(new Error('Image read failed.'))
    reader.readAsDataURL(file)
  })

const uploadPhotos = async (slug) => {
  const bucket = 'valentine-photos'
  const urls = []

  for (let i = 0; i < selectedFiles.length; i += 1) {
    const file = selectedFiles[i]
    const compressed = await compressImage(file)
    const path = `${slug}/photo-${i + 1}.jpg`

    const { error } = await supabase.storage.from(bucket).upload(path, compressed, {
      cacheControl: '3600',
      upsert: true,
      contentType: 'image/jpeg',
    })
    if (error) throw error

    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    urls.push(data.publicUrl)
  }

  return urls
}

generateBtn.addEventListener('click', async () => {
  if (!openingMessage.value.trim() || !finalMessage.value.trim()) {
    alert('Please fill both messages.')
    return
  }
  if (selectedFiles.length === 0) {
    alert('Please add at least 1 photo.')
    return
  }

  generateBtn.disabled = true
  generateBtn.textContent = 'Generating...'
  result.classList.add('hidden')

  try {
    let slug = ''
    let inserted = false

    for (let attempt = 0; attempt < 3 && !inserted; attempt += 1) {
      slug = randomSlug()
      const photos = await uploadPhotos(slug)

      const { error } = await supabase.from('valentines').insert({
        slug,
        opening_message: openingMessage.value.trim(),
        final_message: finalMessage.value.trim(),
        photos,
      })

      if (!error) inserted = true
      if (error && error.code !== '23505') throw error
    }

    if (!inserted) throw new Error('Could not generate a unique link. Try again.')

    const url = `${window.location.origin}/v/${slug}`
    result.innerHTML = `Your link: <a href="${url}" target="_blank">${url}</a>`
    result.classList.remove('hidden')
  } catch (err) {
    alert(err.message || 'Something went wrong.')
  } finally {
    generateBtn.disabled = false
    generateBtn.textContent = 'Generate Link'
  }
})
})()
