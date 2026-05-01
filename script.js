function filterProduct(value) {
    // ૧. બધા પ્રોડક્ટ કાર્ડ્સ મેળવો
    let elements = document.querySelectorAll(".product-card");

    // ૨. દરેક કાર્ડ પર લૂપ ફેરવો
    elements.forEach((element) => {
        // જો 'all' બટન દબાવ્યું હોય તો બધામાંથી 'hide' ક્લાસ કાઢી નાખો
        if (value == "all") {
            element.classList.remove("hide");
        } else {
            // ચેક કરો કે કાર્ડની કેટેગરી ક્લિક કરેલી કેટેગરી જેવી છે?
            if (element.getAttribute("data-category") == value) {
                // મેચ થાય તો બતાવો
                element.classList.remove("hide");
            } else {
                // મેચ ન થાય તો છુપાવી દો
                element.classList.add("hide");
            }
        }
    });
}

// ૧. મોડલ ખોલવાનું ફંક્શન
function openAppModal() {
    var modal = document.getElementById('appModal');
    if (modal) {
        modal.style.display = 'flex';
    } else {
        alert("Error: Modal ID 'appModal' not found in HTML!");
    }
}

// ૨. પ્રોસેસ કરવાનું ફંક્શન (WhatsApp લિંક સાથે)
function processApp(choice) {
    var btnContainer = document.querySelector('.modal-buttons');
    var progress = document.getElementById('progressMsg');

    if (btnContainer) btnContainer.style.display = 'none';
    if (progress) progress.style.display = 'block';

    setTimeout(function() {
        if (choice === 'agree') {
            // તમારો સાચો નંબર અહીં નાખો (91 સાથે)
            var phoneNumber = "919265001814";

            // તમારી ગ્રોસરી ફાઈલનું નામ
            var groceryPageName = "e-groce.html";

            // ફુલ લિંક બનાવવી
            var fullLink = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1) + groceryPageName;

            var message = "Hello! I am ready to pay ₹2500 for the ShopStore app. \n\nCheck my Grocery Store here: " + fullLink;

            window.open("https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message), "_blank");
        } else {
            alert("Our team will contact you soon!");
        }

        // પોપ-અપ બંધ કરવું
        document.getElementById('appModal').style.display = 'none';
        if (btnContainer) btnContainer.style.display = 'flex';
        if (progress) progress.style.display = 'none';
    }, 2000);
}