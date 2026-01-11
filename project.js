   document.getElementById("appointmentForm").addEventListener("submit", function (e) {
            e.preventDefault();
            let doctor = document.getElementById("doctorSelect").value;
            if (doctor === "") { alert("⚠️ Please select a doctor!"); }
            else { alert("🎉 Appointment Booked Successfully with " + doctor); }
        });



        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                target.scrollIntoView({ behavior: 'smooth' });
            });
        });
       
    function bookDoctor(doctorName) {
        document.getElementById("doctorSelect").value = doctorName;
        document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
    }

