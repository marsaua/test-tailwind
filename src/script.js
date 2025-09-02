// Enhanced JavaScript for interactive demo
document.addEventListener('DOMContentLoaded', function() {
    const demoBtn = document.getElementById('demo-btn');
    const message = document.getElementById('message');
    const contactForm = document.getElementById('contact-form');
    const modal = document.getElementById('modal');
    const modalTrigger = document.getElementById('modal-trigger');
    const modalClose = document.getElementById('modal-close');
    const modalCancel = document.getElementById('modal-cancel');
    const modalConfirm = document.getElementById('modal-confirm');
    
    // Demo button functionality
    demoBtn.addEventListener('click', function() {
        message.classList.remove('hidden');
        message.classList.add('fade-in');
        
        // Hide message after 3 seconds
        setTimeout(() => {
            message.classList.add('hidden');
            message.classList.remove('fade-in');
        }, 3000);
    });
    
    // Contact form handling
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple form validation
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        
        if (!firstName || !lastName || !email) {
            showNotification('Please fill in all required fields!', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Form submitted successfully!', 'success');
        contactForm.reset();
    });
    
    // Modal functionality
    modalTrigger.addEventListener('click', function() {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
    
    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
    
    modalClose.addEventListener('click', closeModal);
    modalCancel.addEventListener('click', closeModal);
    
    modalConfirm.addEventListener('click', function() {
        showNotification('Action confirmed!', 'success');
        closeModal();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `${
            type === 'success' ? 'notification-success' : 
            type === 'error' ? 'notification-error' : 
            'notification-info'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Add hover effects to buttons (excluding form inputs)
    const buttons = document.querySelectorAll('button:not([type="submit"])');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.classList.contains('bg-blue-600')) { // Don't affect form submit button
                this.style.transform = 'translateY(-2px)';
                this.style.transition = 'transform 0.2s ease';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Animate progress bars on scroll
    const progressBars = document.querySelectorAll('.bg-blue-600, .bg-green-600, .bg-purple-600');
    const animateProgressBars = () => {
        progressBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                bar.style.transition = 'width 1.5s ease-in-out';
            }
        });
    };
    
    // Trigger animation on scroll
    window.addEventListener('scroll', animateProgressBars);
    animateProgressBars(); // Initial check
});
