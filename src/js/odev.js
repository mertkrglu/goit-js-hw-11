import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

// API Bilgileri
const API_KEY = '25016149-459cc745d60a20aa9a47a0430';
const BASE_URL = 'https://pixabay.com/api/';

const form = document.querySelector('#search-form');
const gallery = document.querySelector('.gallery');
const loader = document.querySelector('#loader');

// SimpleLightbox örneğini bir kez tanımlıyoruz
let lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const searchTerm = event.target.elements.query.value.trim();

  if (searchTerm === '') {
    iziToast.error({ message: 'Please enter a search term!' });
    return;
  }

  // 1. Arayüzü hazırla: Galeri temizle ve loader'ı göster
  gallery.innerHTML = '';
  loader.style.display = 'block';

  // 2. HTTP İsteği
  const searchParams = new URLSearchParams({
    key: API_KEY,
    q: searchTerm,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
  });

  fetch(`${BASE_URL}?${searchParams}`)
    .then(response => {
      if (!response.ok) throw new Error(response.status);
      return response.json();
    })
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }

      // 3. Markup Oluşturma (Tek seferde ekleme)
      const markup = data.hits.map(image => createCard(image)).join('');
      gallery.innerHTML = markup;

      // 4. Lightbox'ı güncelle
      lightbox.refresh();
    })
    .catch(error => {
      iziToast.error({
        message: 'Something went wrong. Please try again later.',
      });
      console.error(error);
    })
    .finally(() => {
      // İstek bittiğinde loader'ı gizle
      loader.style.display = 'none';
      form.reset();
    });
});

// Kart tasarımı fonksiyonu
function createCard({
  webformatURL,
  largeImageURL,
  tags,
  likes,
  views,
  comments,
  downloads,
}) {
  return `
    <li class="gallery-item">
      <a class="gallery-link" href="${largeImageURL}">
        <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
      </a>
      <div class="info">
        <p><b>Likes:</b> ${likes}</p>
        <p><b>Views:</b> ${views}</p>
        <p><b>Comments:</b> ${comments}</p>
        <p><b>Downloads:</b> ${downloads}</p>
      </div>
    </li>
  `;
}
