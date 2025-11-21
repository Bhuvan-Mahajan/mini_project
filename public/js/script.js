const decrementBtn = document.getElementById("decrement");
    const incrementBtn = document.getElementById("increment");
    const seatsInput = document.getElementById("availableSeats");

    decrementBtn.addEventListener("click", () => {
      let currentValue = parseInt(seatsInput.value, 10);
      if (currentValue > 1) {
        seatsInput.value = currentValue - 1;
        incrementBtn.disabled = false;
      }
      if (seatsInput.value == 1) {
        decrementBtn.disabled = true;
      }
    });

    incrementBtn.addEventListener("click", () => {
      let currentValue = parseInt(seatsInput.value, 10);
      if (currentValue < 10) {
        seatsInput.value = currentValue + 1;
        decrementBtn.disabled = false;
      }
      if (seatsInput.value == 10) {
        incrementBtn.disabled = true;
      }
    });


     function scrollToForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
        const messageModal = document.getElementById('message-modal');
        const messageText = document.getElementById('message-text');

        function showMessage(message) {
            messageText.textContent = message;
            messageModal.classList.remove('hidden');
        }
        
      
        function closeMessage() {
            messageModal.classList.add('hidden');
        }


        (function () {
    const group = document.getElementById('starGroup');
    if (!group) return;
    const hidden = document.getElementById('rating');
    const buttons = Array.from(group.querySelectorAll('.star-btn'));

    function paint(n) {
      buttons.forEach(btn => {
        const icon = btn.querySelector('.star-icon');
        const v = Number(btn.dataset.value);
        icon.classList.toggle('text-yellow-400', v <= n);
        icon.classList.toggle('text-gray-300', v > n);
      });
    }
    if (hidden.value) paint(Number(hidden.value));
    buttons.forEach(btn => {
      btn.addEventListener('mouseenter', () => paint(Number(btn.dataset.value)));
      btn.addEventListener('mouseleave', () => paint(Number(hidden.value || 0)));
      btn.addEventListener('click', () => {
        hidden.value = btn.dataset.value;
        paint(Number(hidden.value));
      });
    });
  })();
        
