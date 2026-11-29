        /* 
         * Lumehelveste genereerimise skript
         * Allikas:
         * - Tuts+, "How to create animated snow on a website (with CSS and JavaScript)" 
         *   https://webdesign.tutsplus.com/how-to-create-animated-snow-on-a-website-with-css-and-javascript--cms-93562t
         * (vaadatud 28.11.2026)
         */
        const helveste_arv = 100;  //Määrab lumehelveste arvu
        const sümbolid = ['❄', '❅', '❆'];  //Loob lumehelbed sümbolitega
    
        for (let i = 0; i < helveste_arv; i++) {
            //Loob uue elemendi ja annab CSS-klassi nime et seda kujundada
            const helves = document.createElement('div');  
            helves.className = 'lumehelves';  

            // Valib eelloodud sümbolitest juhusliku sümboli ja paneb selle elemendi sisse
            helves.innerText = sümbolid[Math.floor(Math.random() * sümbolid.length)];
            helves.style.top = Math.random() * 95 + '%';  //Määrab helbele juhusliku vertikaalse algpositsiooni ekraanil
            helves.style.fontSize = (Math.random() *  25 + 15) + 'px';   //Annab helbele juhusliku suuruse
            helves.style.opacity = (Math.random() * 0.7 + 0.2).toFixed(2);  //Määrab helbele juhusliku läbipaistvuse
            helves.style.animationDuration = (Math.random() * 10 + 5) + 's';  // Määrab juhusliku langemiskiiruse
            helves.style.animationDelay = -(Math.random() * 15) + 's' //Annab juhusliku langemise stardiaja viivituse
            
            // Annab helbele juhusliku rotatsiooni, et kõik helbed ei oleks samaugused
            const pööre = Math.random() * 360;   
            helves.style.transform = `rotate(${pööre}deg)`;

            // Otsustab juhuslikult (50/50 tõenäosusega), kas helves ilmub rohkem parema või vasaku serva poole
            if (Math.random() > 0.5) {
                helves.style.left = Math.random() * 30 + '%';
            } else {
                helves.style.right = Math.random() * 30 + '%';
            }
            document.body.appendChild(helves); // Lisab loodud lumehelbe veebilehele
        }