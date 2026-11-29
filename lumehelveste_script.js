 /* 
        Lumehelveste genereerimise skript
        Aluseks: https://webdesign.tutsplus.com/how-to-create-animated-snow-on-a-website-with-css-and-javascript--cms-93562t
        Autor: Karoliine Torp
        */
        const helveste_arv = 100;
        const sümbolid = ['❄', '❅', '❆'];
    
        for (let i = 0; i < helveste_arv; i++) {
            const helves = document.createElement('div');
            helves.className = 'lumehelves';
            helves.innerText = sümbolid[Math.floor(Math.random() * sümbolid.length)];
            helves.style.top = Math.random() * 95 + '%';
            helves.style.fontSize = (Math.random() *  25 + 15) + 'px';
            helves.style.opacity = (Math.random() * 0.7 + 0.2).toFixed(2);
            helves.style.animationDuration = (Math.random() * 10 + 5) + 's';
            helves.style.animationDelay = -(Math.random() * 15) + 's'
            const pööre = Math.random() * 360;
            helves.style.transform = `rotate(${pööre}deg)`;
            if (Math.random() > 0.5) {
                helves.style.left = Math.random() * 30 + '%';
            } else {
                helves.style.right = Math.random() * 30 + '%';
            }
            document.body.appendChild(helves);
        }