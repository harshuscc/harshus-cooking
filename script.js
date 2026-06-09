document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Global Selectors (Enquiry Modal)
    // ==========================================
    const modal = document.getElementById('enquire-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalContentContainer = document.getElementById('modal-content-container');
    
    const form = document.getElementById('enquire-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const formWrapper = document.getElementById('form-wrapper');

    // ==========================================
    // 2. Welcome Pop-up Logic (First-Time Visitors)
    // ==========================================
    const welcomePopup = document.getElementById('welcome-popup');
    const closeWelcomeBtn = document.getElementById('close-welcome-btn');
    const popupContent = document.getElementById('welcome-popup-content');

    // Safety check: Only run this if the popup exists on the current HTML page
    if (welcomePopup && popupContent) {
        const hasVisited = localStorage.getItem('harshus_first_visit');

        if (!hasVisited) {
            welcomePopup.classList.remove('hidden');
            setTimeout(() => {
                welcomePopup.classList.remove('opacity-0');
                popupContent.classList.remove('scale-95');
                popupContent.classList.add('scale-100');
            }, 100);
            localStorage.setItem('harshus_first_visit', 'true');
        }

        if (closeWelcomeBtn) {
            closeWelcomeBtn.addEventListener('click', () => {
                welcomePopup.classList.add('opacity-0');
                popupContent.classList.remove('scale-100');
                popupContent.classList.add('scale-95');
                setTimeout(() => {
                    welcomePopup.classList.add('hidden');
                }, 300);
            });
        }
    }

    // ==========================================
    // 3. Enquiry Modal Logic
    // ==========================================
    function resetModal() {
        const successMessage = document.getElementById('success-message-wrapper');
        if (successMessage) successMessage.remove(); 

        if (form) form.reset();
        if (formStatus) formStatus.textContent = '';
        if (formWrapper) formWrapper.style.display = 'block'; 
        
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Enquiry';
        }
    }

    function openModal() {
        resetModal(); 
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => { modal.classList.remove('opacity-0'); }, 10);
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.add('opacity-0');
            setTimeout(() => { modal.classList.add('hidden'); }, 300);
        }
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) { closeModal(); }
        });
    }

    // ==========================================
    // 4. Form Submission Handler
    // ==========================================
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            formStatus.textContent = 'Sending...';
            formStatus.className = 'text-textMuted text-center text-sm mt-3';
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';

            const formData = new FormData(form);
            const endpoint = 'https://api.web3forms.com/submit';

            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();

                if (response.ok && data.success) {
                    if (modalContentContainer) {
                        formWrapper.style.display = 'none'; 
                        
                        const successMessageHTML = `
                          <div id="success-message-wrapper"
                         class="mx-auto text-center p-6 bg-white rounded-lg shadow-md max-w-sm">
                          <h2 class="text-2xl font-serif font-bold text-primary mb-2">
                          🎉 Enquiry Sent!
                         </h2>
                          <p class="text-textMuted text-base leading-relaxed">
                           Thank you! Harshu will reach out to you shortly.
                         </p>
                        </div>
                        `;
                        modalContentContainer.insertAdjacentHTML('beforeend', successMessageHTML);
                    }
                } else {
                    formStatus.textContent = data.message || 'Submission failed. Please try again.';
                    formStatus.className = 'text-red-600 text-center text-sm mt-3';
                }
            } catch (error) {
                formStatus.textContent = 'Network error. Deploy site to Vercel to fully test form.';
                formStatus.className = 'mt-4 text-sm text-orange-600 font-medium text-center';
            } finally {
                if(formWrapper.style.display !== 'none') { 
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Enquiry';
                }
            }
        });
    }

    // ==========================================
    // 5. Certificate Verification (Real API)
    // ==========================================
    const verifyBtn = document.getElementById('verify-btn');
    const verifyInput = document.getElementById('certificate-input');
    const verifyResult = document.getElementById('verification-result');

    if (verifyBtn) {
        verifyBtn.addEventListener('click', async () => {
            const code = verifyInput.value.trim();
            verifyResult.innerHTML = "";
            verifyResult.className = "mt-4 text-sm font-medium min-h-[20px]";

            if (!code) {
                verifyResult.textContent = "Please enter a certificate code.";
                verifyResult.classList.add("text-primary");
                return;
            }

            verifyResult.textContent = "Verifying...";
            verifyResult.classList.add("text-textMuted");

            try {
                const response = await fetch(`/api/verify-certificate?code=${code}`);
                const data = await response.json();

                if (response.ok) {
                    verifyResult.innerHTML = `<span class="text-green-600 font-bold">Valid Certificate Found!</span><br>
                    Student: ${data.name}<br>
                    Class: ${data.class}<br>
                    Date: ${data.date}`;
                    verifyResult.className = "mt-4 text-sm text-textMain bg-green-50 p-3 rounded border border-green-200";
                } else {
                    verifyResult.textContent = data.message || "Invalid code.";
                    verifyResult.className = "mt-4 text-sm text-red-600 font-bold";
                }
            } catch (error) {
                console.error("Verification Error:", error);
                verifyResult.textContent = "Unable to connect to verification server. (This feature requires the site to be deployed).";
                verifyResult.className = "mt-4 text-sm text-orange-600 font-medium";
            }
        });
    }

    // ==========================================
    // 6. Client-Side Search Logic (for all-classes.html)
    // ==========================================
    const searchInput = document.getElementById('class-search');
    const classCards = document.querySelectorAll('#all-classes-section a');

    if (searchInput && classCards.length > 0) {
        searchInput.addEventListener('keyup', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();

            classCards.forEach(card => {
                const cardText = card.textContent.toLowerCase();
                if (cardText.includes(searchTerm)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

});
