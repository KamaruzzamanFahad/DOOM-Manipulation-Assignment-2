
const getAllData = async (search) => {
    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`);
    const data = await response.json();
    displayData(data.drinks);
}

getAllData("margarita");


const handleSearch = () => {
    const searchText = document.getElementById("searchInput").value;
    getAllData(searchText);
}


const displayData = (data) => {
    const itemcontainer = document.getElementById("itemcontainer");
    itemcontainer.innerHTML = "";

    if (!data?.length) {
        itemcontainer.innerHTML = "<p>No data found</p>";
        return;
    }

    data.forEach(item => {
        const card = document.createElement("div");
        card.style.cssText = `
            display:flex;
            flex-direction:column;
            align-items:center;
            gap:5px;
            width:300px;
            border:1px solid #858585ff;
            border-radius:5px;
        `;

        card.innerHTML = `
            <img style="width:300px;height:300px;" src="${item.strDrinkThumb}" alt="">
            <div style="display:flex;flex-direction:column;align-items:center;gap:5px;padding:5px;">
                <p style="margin:0; font-weight: bold;">Name: ${item.strDrink}</p>
                <p style="margin:0;">Category: ${item.strCategory}</p>
                <p style="margin:0;">Instraction: ${item.strInstructions.slice(0,50)}</p>
            </div>
            <div style="display:flex;justify-content:center;align-items:center;gap:5px;margin-bottom:5px;">
                <button class="add-btn" style="padding:5px;border:1px solid #000;border-radius:5px;cursor:pointer;">
                    Add to Group
                </button>
                <button onclick="openModal('${item.idDrink}')" style="padding:5px;border:1px solid #000;border-radius:5px;cursor:pointer;">
                    Details
                </button>
            </div>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(item);
        });

        itemcontainer.appendChild(card);
    });
};


let sl = 0;

const addToCart = (item) => {
    if (sl >= 7) {
        alert("You can only add 6 items to the cart");
        return;
    }
    sl++;
    const cartTableBody = document.getElementById("cartTableBody");
    cartTableBody.innerHTML += `
     <tr>
            <td style="padding: 10px;">${sl}</td>
            <td style="padding: 10px;"><img style="width: 50px; height: 50px;" src="${item.strDrinkThumb}" alt=""></td>
            <td style="padding: 10px;">${item.strDrink}</td>
        </tr>
    `
    
}


const openModal = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(response => response.json())
    .then(data => {

        const maincontiner = document.getElementById("maincontiner");
    maincontiner.innerHTML += `
    <div id="modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="background: white; border-radius: 8px; width: 90%; max-width: 600px; position: relative; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
    <div style="padding: 24px; border-bottom: 1px solid #e5e7eb;">
      <h2 style="margin: 0; font-size: 20px; font-weight: 600; color: #1f2937;">Cocktail glass</h2>
      <button onclick="closeModal()" style="position: absolute; top: 16px; right: 16px; background: none; border: none; font-size: 24px; color: #9ca3af; cursor: pointer; padding: 0; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;">×</button>
    </div>
    <div style="padding: 24px;">
      <img src="${data.drinks[0].strDrinkThumb}" style="width: 100%; height: auto; border-radius: 8px; display: block;">
      <div style="margin-top: 24px;">
        <h3 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 600; color: #1f2937;">Details</h3>
        <div style="margin-bottom: 12px;">
          <span style="color: #6b7280; font-size: 14px;">Category: </span>
          <span style="color: #1f2937; font-size: 14px; font-weight: 600;">${data.drinks[0].strCategory}</span>
        </div>
        <div style="margin-bottom: 16px;">
          <span style="color: #6b7280; font-size: 14px;">Alcoholic: </span>
          <span style="color: #1f2937; font-size: 14px; font-weight: 600;">${data.drinks[0].strAlcoholic}</span>
        </div>
        <p style="margin: 0; color: #4b5563; font-size: 14px; line-height: 1.6;">${data.drinks[0].strInstructions}</p>
      </div>
    </div>
    <div style="padding: 16px 24px; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center;">
      <button onclick="closeModal()" style="background: #6b7280; color: white; border: none; padding: 8px 24px; border-radius: 4px; font-size: 14px; font-weight: 500; cursor: pointer;">Close</button>
    </div>
  </div>
</div>
    `
    })
    
}

const closeModal = () => {
    const modal = document.getElementById("modal");
    const maincontiner = document.getElementById("maincontiner");
    maincontiner.removeChild(modal);
}





