const defaultConfig = {
      main_title: "🔥 Lista de Churrasco",
      subtitle: "Planeje seu churrasco perfeito",
      button_print: "Imprimir Lista",
      background_color: "#667eea",
      surface_color: "#f7fafc",
      text_color: "#2d3748",
      primary_action_color: "#667eea",
      secondary_action_color: "#48bb78",
      font_family: "Segoe UI",
      font_size: 16
    };

    let currentPortions = 10;
    let currentMarket = 'custom';
    let customPrices = {};

    const marketPrices = {
      carrefour: {
        "Picanha": 89.90,
        "Costela": 45.90,
        "Linguiça": 28.90,
        "Frango": 18.90,
        "Coração de frango": 24.90,
        "Pão de alho": 8.90,
        "Farofa": 12.90,
        "Vinagrete": 6.50,
        "Queijo coalho": 35.90,
        "Cerveja": 3.50,
        "Refrigerante": 6.90,
        "Água": 2.50,
        "Gelo": 8.90,
        "Carvão": 15.90,
        "Sal grosso": 4.90,
        "Guardanapos": 0.50,
        "Pratos descartáveis": 0.80
      },
      extra: {
        "Picanha": 92.90,
        "Costela": 48.90,
        "Linguiça": 29.90,
        "Frango": 19.90,
        "Coração de frango": 26.90,
        "Pão de alho": 9.50,
        "Farofa": 13.50,
        "Vinagrete": 7.00,
        "Queijo coalho": 37.90,
        "Cerveja": 3.80,
        "Refrigerante": 7.50,
        "Água": 2.80,
        "Gelo": 9.50,
        "Carvão": 16.90,
        "Sal grosso": 5.20,
        "Guardanapos": 0.60,
        "Pratos descartáveis": 0.90
      },
      assai: {
        "Picanha": 79.90,
        "Costela": 39.90,
        "Linguiça": 24.90,
        "Frango": 16.90,
        "Coração de frango": 21.90,
        "Pão de alho": 7.90,
        "Farofa": 10.90,
        "Vinagrete": 5.50,
        "Queijo coalho": 32.90,
        "Cerveja": 2.90,
        "Refrigerante": 5.90,
        "Água": 1.90,
        "Gelo": 7.50,
        "Carvão": 13.90,
        "Sal grosso": 3.90,
        "Guardanapos": 0.40,
        "Pratos descartáveis": 0.60
      }
    };

    const baseRecipe = {
      carnes: [
        { name: "Picanha", amount: 0.4, unit: "kg" },
        { name: "Costela", amount: 0.5, unit: "kg" },
        { name: "Linguiça", amount: 0.3, unit: "kg" },
        { name: "Frango", amount: 0.3, unit: "kg" },
        { name: "Coração de frango", amount: 0.15, unit: "kg" }
      ],
      acompanhamentos: [
        { name: "Pão de alho", amount: 2, unit: "unidades" },
        { name: "Farofa", amount: 0.1, unit: "kg" },
        { name: "Vinagrete", amount: 0.15, unit: "kg" },
        { name: "Queijo coalho", amount: 0.15, unit: "kg" }
      ],
      bebidas: [
        { name: "Cerveja", amount: 3, unit: "latas" },
        { name: "Refrigerante", amount: 0.5, unit: "litros" },
        { name: "Água", amount: 0.5, unit: "litros" },
        { name: "Gelo", amount: 1, unit: "kg" }
      ],
      extras: [
        { name: "Carvão", amount: 3, unit: "kg" },
        { name: "Sal grosso", amount: 0.05, unit: "kg" },
        { name: "Guardanapos", amount: 10, unit: "unidades" },
        { name: "Pratos descartáveis", amount: 3, unit: "unidades" }
      ]
    };

    function formatQuantity(amount) {
      if (amount >= 1) {
        return amount.toFixed(1).replace('.0', '');
      }
      return amount.toFixed(2);
    }

    function formatPrice(price) {
      return `R$ ${price.toFixed(2).replace('.', ',')}`;
    }

    function getItemPrice(itemName) {
      if (currentMarket === 'custom') {
        return customPrices[itemName] || 0;
      }
      return marketPrices[currentMarket][itemName] || 0;
    }

    function calculateTotal() {
      let total = 0;
      const allItems = [
        ...baseRecipe.carnes,
        ...baseRecipe.acompanhamentos,
        ...baseRecipe.bebidas,
        ...baseRecipe.extras
      ];

      allItems.forEach(item => {
        const calculatedAmount = item.amount * currentPortions;
        const unitPrice = getItemPrice(item.name);
        total += calculatedAmount * unitPrice;
      });

      document.getElementById('total-amount').textContent = formatPrice(total);
    }

    function renderShoppingList() {
      const listContainer = document.getElementById('shopping-list');
      listContainer.innerHTML = '';

      const categories = {
        '🥩 Carnes': baseRecipe.carnes,
        '🍚 Acompanhamentos': baseRecipe.acompanhamentos,
        '🍺 Bebidas': baseRecipe.bebidas,
        '🔧 Extras': baseRecipe.extras
      };

      for (const [categoryName, items] of Object.entries(categories)) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category';

        const categoryTitle = document.createElement('div');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = categoryName;
        categoryDiv.appendChild(categoryTitle);

        items.forEach(item => {
          const calculatedAmount = item.amount * currentPortions;
          const itemDiv = document.createElement('div');
          itemDiv.className = 'item';

          const itemDetails = document.createElement('div');
          itemDetails.className = 'item-details';

          const itemName = document.createElement('span');
          itemName.className = 'item-name';
          itemName.textContent = item.name;

          const itemQuantity = document.createElement('span');
          itemQuantity.className = 'item-quantity';
          itemQuantity.textContent = `${formatQuantity(calculatedAmount)} ${item.unit}`;

          itemDetails.appendChild(itemName);
          itemDetails.appendChild(itemQuantity);

          if (currentMarket === 'custom') {
            const priceInput = document.createElement('input');
            priceInput.type = 'number';
            priceInput.step = '0.01';
            priceInput.min = '0';
            priceInput.className = 'price-input';
            priceInput.placeholder = 'R$ 0,00';
            priceInput.value = customPrices[item.name] || '';
            priceInput.addEventListener('input', (e) => {
              const value = parseFloat(e.target.value) || 0;
              customPrices[item.name] = value;
              calculateTotal();
            });
            itemDiv.appendChild(itemDetails);
            itemDiv.appendChild(priceInput);
          } else {
            const unitPrice = getItemPrice(item.name);
            const totalPrice = calculatedAmount * unitPrice;
            const priceDisplay = document.createElement('span');
            priceDisplay.className = 'price-display';
            priceDisplay.textContent = formatPrice(totalPrice);
            itemDiv.appendChild(itemDetails);
            itemDiv.appendChild(priceDisplay);
          }

          categoryDiv.appendChild(itemDiv);
        });

        listContainer.appendChild(categoryDiv);
      }

      calculateTotal();
    }

    function updatePortionDisplay() {
      document.getElementById('portion-number').textContent = currentPortions;
      renderShoppingList();
    }

    document.getElementById('increase-btn').addEventListener('click', () => {
      currentPortions++;
      updatePortionDisplay();
    });

    document.getElementById('decrease-btn').addEventListener('click', () => {
      if (currentPortions > 1) {
        currentPortions--;
        updatePortionDisplay();
      }
    });

    document.querySelectorAll('.market-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.market-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMarket = btn.dataset.market;
        renderShoppingList();
      });
    });

    document.getElementById('print-btn').addEventListener('click', () => {
      window.print();
    });

    async function onConfigChange(config) {
      const baseSize = config.font_size || defaultConfig.font_size;
      const customFont = config.font_family || defaultConfig.font_family;
      const baseFontStack = 'Tahoma, Geneva, Verdana, sans-serif';
      const fontFamily = `${customFont}, ${baseFontStack}`;

      document.body.style.fontFamily = fontFamily;
      document.body.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;

      const mainTitle = document.getElementById('main-title');
      mainTitle.textContent = config.main_title || defaultConfig.main_title;
      mainTitle.style.fontSize = `${baseSize * 2.5}px`;
      mainTitle.style.color = config.text_color || defaultConfig.text_color;
      mainTitle.style.fontFamily = fontFamily;

      const subtitle = document.getElementById('subtitle');
      subtitle.textContent = config.subtitle || defaultConfig.subtitle;
      subtitle.style.fontSize = `${baseSize * 1.1}px`;
      subtitle.style.fontFamily = fontFamily;

      const buttonPrintText = document.getElementById('button-print-text');
      buttonPrintText.textContent = config.button_print || defaultConfig.button_print;

      const portionSelector = document.querySelector('.portion-selector');
      portionSelector.style.background = config.surface_color || defaultConfig.surface_color;

      const portionLabel = document.querySelector('.portion-selector label');
      portionLabel.style.color = config.text_color || defaultConfig.text_color;
      portionLabel.style.fontSize = `${baseSize * 1.1}px`;
      portionLabel.style.fontFamily = fontFamily;

      const portionBtns = document.querySelectorAll('.portion-btn');
      portionBtns.forEach(btn => {
        btn.style.background = config.primary_action_color || defaultConfig.primary_action_color;
        btn.style.fontSize = `${baseSize * 1.5}px`;
      });

      const portionDisplay = document.querySelector('.portion-display');
      portionDisplay.style.borderColor = config.primary_action_color || defaultConfig.primary_action_color;

      const portionNumber = document.querySelector('.portion-number');
      portionNumber.style.color = config.primary_action_color || defaultConfig.primary_action_color;
      portionNumber.style.fontSize = `${baseSize * 2.5}px`;
      portionNumber.style.fontFamily = fontFamily;

      const portionLabelText = document.querySelector('.portion-label');
      portionLabelText.style.fontSize = `${baseSize * 0.9}px`;
      portionLabelText.style.fontFamily = fontFamily;

      const shoppingList = document.querySelector('.shopping-list');
      shoppingList.style.background = config.surface_color || defaultConfig.surface_color;

      const categoryTitles = document.querySelectorAll('.category-title');
      categoryTitles.forEach(title => {
        title.style.color = config.text_color || defaultConfig.text_color;
        title.style.fontSize = `${baseSize * 1.3}px`;
        title.style.borderBottomColor = config.primary_action_color || defaultConfig.primary_action_color;
        title.style.fontFamily = fontFamily;
      });

      const itemNames = document.querySelectorAll('.item-name');
      itemNames.forEach(name => {
        name.style.color = config.text_color || defaultConfig.text_color;
        name.style.fontSize = `${baseSize}px`;
        name.style.fontFamily = fontFamily;
      });

      const itemQuantities = document.querySelectorAll('.item-quantity');
      itemQuantities.forEach(qty => {
        qty.style.color = config.primary_action_color || defaultConfig.primary_action_color;
        qty.style.fontSize = `${baseSize * 1.1}px`;
        qty.style.fontFamily = fontFamily;
      });

      const items = document.querySelectorAll('.item');
      items.forEach(item => {
        item.style.borderColor = 'transparent';
      });

      const printBtn = document.getElementById('print-btn');
      printBtn.style.background = config.secondary_action_color || defaultConfig.secondary_action_color;
      printBtn.style.fontSize = `${baseSize * 1.1}px`;
      printBtn.style.fontFamily = fontFamily;

      const totalSection = document.querySelector('.total-section');
      totalSection.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;

      const totalLabel = document.querySelector('.total-label');
      totalLabel.style.fontSize = `${baseSize * 1.1}px`;
      totalLabel.style.fontFamily = fontFamily;

      const totalAmount = document.querySelector('.total-amount');
      totalAmount.style.fontSize = `${baseSize * 3}px`;
      totalAmount.style.fontFamily = fontFamily;

      const marketSelector = document.querySelector('.market-selector');
      marketSelector.style.background = config.surface_color || defaultConfig.surface_color;

      const marketLabel = document.querySelector('.market-selector label');
      marketLabel.style.color = config.text_color || defaultConfig.text_color;
      marketLabel.style.fontSize = `${baseSize * 1.1}px`;
      marketLabel.style.fontFamily = fontFamily;

      const marketBtns = document.querySelectorAll('.market-btn');
      marketBtns.forEach(btn => {
        btn.style.color = config.text_color || defaultConfig.text_color;
        btn.style.fontSize = `${baseSize}px`;
        btn.style.fontFamily = fontFamily;
        if (btn.classList.contains('active')) {
          btn.style.background = config.primary_action_color || defaultConfig.primary_action_color;
          btn.style.color = 'white';
          btn.style.borderColor = config.primary_action_color || defaultConfig.primary_action_color;
        }
      });

      const priceInputs = document.querySelectorAll('.price-input');
      priceInputs.forEach(input => {
        input.style.fontSize = `${baseSize * 0.9}px`;
        input.style.fontFamily = fontFamily;
      });

      const priceDisplays = document.querySelectorAll('.price-display');
      priceDisplays.forEach(display => {
        display.style.color = config.secondary_action_color || defaultConfig.secondary_action_color;
        display.style.fontSize = `${baseSize}px`;
        display.style.fontFamily = fontFamily;
      });
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities: (config) => ({
          recolorables: [
            {
              get: () => config.background_color || defaultConfig.background_color,
              set: (value) => {
                config.background_color = value;
                window.elementSdk.setConfig({ background_color: value });
              }
            },
            {
              get: () => config.surface_color || defaultConfig.surface_color,
              set: (value) => {
                config.surface_color = value;
                window.elementSdk.setConfig({ surface_color: value });
              }
            },
            {
              get: () => config.text_color || defaultConfig.text_color,
              set: (value) => {
                config.text_color = value;
                window.elementSdk.setConfig({ text_color: value });
              }
            },
            {
              get: () => config.primary_action_color || defaultConfig.primary_action_color,
              set: (value) => {
                config.primary_action_color = value;
                window.elementSdk.setConfig({ primary_action_color: value });
              }
            },
            {
              get: () => config.secondary_action_color || defaultConfig.secondary_action_color,
              set: (value) => {
                config.secondary_action_color = value;
                window.elementSdk.setConfig({ secondary_action_color: value });
              }
            }
          ],
          borderables: [],
          fontEditable: {
            get: () => config.font_family || defaultConfig.font_family,
            set: (value) => {
              config.font_family = value;
              window.elementSdk.setConfig({ font_family: value });
            }
          },
          fontSizeable: {
            get: () => config.font_size || defaultConfig.font_size,
            set: (value) => {
              config.font_size = value;
              window.elementSdk.setConfig({ font_size: value });
            }
          }
        }),
        mapToEditPanelValues: (config) => new Map([
          ["main_title", config.main_title || defaultConfig.main_title],
          ["subtitle", config.subtitle || defaultConfig.subtitle],
          ["button_print", config.button_print || defaultConfig.button_print]
        ])
      });
    }

    renderShoppingList();