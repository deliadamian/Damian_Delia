document.addEventListener('DOMContentLoaded', function() {
    const titluMonitorizare = document.getElementById('titlu-monitorizare');
    const containerImaginiStatice = document.getElementById('container-imagini-monitorizare');
    const slideshowContainer = document.getElementById('slideshow-container');
    const imaginiMonitorizare = document.querySelectorAll('#container-imagini-monitorizare .imagine-monitorizare');
    
    let imagesArray = Array.from(imaginiMonitorizare);
    let slideshowInterval;
    const TOTAL_IMAGES = imagesArray.length;
    let currentIndex = 0; 

    function stopSlideshow() {
        clearInterval(slideshowInterval);
        containerImaginiStatice.classList.remove('ascuns');
        slideshowContainer.classList.add('ascuns'); 
        slideshowContainer.innerHTML = ''; 
    }
    
    function renderCarousel() {
        slideshowContainer.innerHTML = ''; 
        
        const carouselTrack = document.createElement('div');
        carouselTrack.id = 'carousel-track'; 
        
        for (let i = 0; i < 3; i++) {
            const imageIndex = (currentIndex + i) % TOTAL_IMAGES;
            const img = imagesArray[imageIndex].cloneNode(true);
            
            const imageWrapper = document.createElement('div');
            imageWrapper.className = 'carousel-item';
            
            img.style.width = ''; 
            img.style.height = ''; 
            
            imageWrapper.appendChild(img);
            
            const text = document.createElement('div');
            text.className = 'image-caption';
            text.textContent = img.alt || `Imagine ${imageIndex + 1}`; 
            imageWrapper.appendChild(text);

            carouselTrack.appendChild(imageWrapper);
        }
        
        slideshowContainer.appendChild(carouselTrack);
    }
    
    function shiftCarousel() {
        currentIndex = (currentIndex + 1) % TOTAL_IMAGES;
        
        renderCarousel();
    }
    
    function startSlideshow() {
        if (imagesArray.length < 3) {
             console.error("Nu sunt suficiente imagini (necesar minim 3) pentru a rula acest carusel.");
             return; 
        }

        stopSlideshow(); 

        containerImaginiStatice.classList.add('ascuns');
        slideshowContainer.classList.remove('ascuns'); 
        
        currentIndex = 0;
        renderCarousel();
        
        slideshowInterval = setInterval(shiftCarousel, 3000); 
    }

    titluMonitorizare.addEventListener('dblclick', startSlideshow);

    titluMonitorizare.addEventListener('click', stopSlideshow);
});