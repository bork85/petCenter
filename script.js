
      document.addEventListener('DOMContentLoaded', function() {
        const section = document.getElementById('depoimentos');
        if (!section) return;
        
        const carousel = section.querySelector('.flex.transition-transform');
        const cards = carousel.querySelectorAll('.w-full.flex-shrink-0');
        const buttons = section.querySelectorAll('button');
        
        let currentIndex = 0;
        
        function updateCarousel() {
          carousel.style.transform = `translateX(calc(${-currentIndex * 100}%))`;
        }
        
        function nextSlide() {
          currentIndex = (currentIndex + 1) % cards.length;
          updateCarousel();
        }
        
        function prevSlide() {
          currentIndex = (currentIndex - 1 + cards.length) % cards.length;
          updateCarousel();
        }
        
        // Adicionar listeners aos botões
        buttons.forEach(button => {
          const icon = button.querySelector('.material-symbols-outlined');
          if (!icon) return;
          
          const iconText = icon.textContent.trim();
          
          if (iconText === 'chevron_left') {
            button.addEventListener('click', prevSlide);
          } else if (iconText === 'chevron_right') {
            button.addEventListener('click', nextSlide);
          }
        });
      });