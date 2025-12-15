document.addEventListener('DOMContentLoaded', function() {
    
    const contactForm = document.getElementById('contactForm');
   
    if (contactForm) {

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const phone_number = document.getElementById('phone-number').value.trim(); 

            if (name === "" || email === "" || message === "" || phone_number === "") {
                
                alert("Mohon lengkapi Nama, Nomor Telpon, Email, dan Pesan sebelum mengirim!");
                
            } else {
                // Jika sukses
                alert("Terima kasih, " + name + "! Pesan Anda telah kami terima, kami akan segera menghubungi nomor telpon anda!");
                contactForm.reset();
            }
        });
    }
});