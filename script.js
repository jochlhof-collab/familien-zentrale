// EINKAUF HINZUFÜGEN
function addShop() {
    const date = document.getElementById('shopDate').value;
    const text = document.getElementById('shopItem').value;
    
    if(!text) {
        alert("Bitte Artikel eingeben!");
        return;
    }
    
    let shop = loadData('fam_shop');
    // Wir speichern das Datum mit (kann auch leer sein, falls kein Datum gewählt wurde)
    shop.push({date, text});
    saveData('fam_shop', shop);
    
    // Eingabefeld leeren
    document.getElementById('shopItem').value = '';
    renderShop();
}

// EINKAUF ANZEIGEN
function renderShop() {
    const list = document.getElementById('shopList');
    list.innerHTML = '';
    
    let shop = loadData('fam_shop');
    
    // Sortieren: Einträge mit Datum nach oben, dann chronologisch
    shop.sort((a, b) => {
        if (!a.date) return 1;
        if (!b.date) return -1;
        return new Date(a.date) - new Date(b.date);
    });

    shop.forEach((item, index) => {
        let dateDisplay = "";
        if(item.date) {
            const d = new Date(item.date);
            dateDisplay = `<span class="date-tag" style="background: #C8E6C9; color: #2E7D32;">${d.toLocaleDateString('de-DE', {day: '2-digit', month: '2-digit'})}</span>`;
        }

        list.innerHTML += `<div class="list-item">
            <div>
                ${dateDisplay}
                <span>${item.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteItem('fam_shop', ${index}, renderShop)">✕</button>
        </div>`;
    });
}