// ===== API Configuration =====
const BASE_URL = "https://open.er-api.com/v6/latest";

// ===== DOM Elements =====
const converterForm = document.getElementById("converterForm");
const amountInput = document.getElementById("amountInput");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.querySelector(".convert-btn");
const resultContent = document.getElementById("resultContent");
const rateInfo = document.getElementById("rateInfo");
const lastUpdate = document.getElementById("lastUpdate");
const swapBtn = document.getElementById("swapBtn");
const themeToggle = document.getElementById("themeToggle");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

// ===== Theme Management =====
const initializeTheme = () => {
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
};

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDarkMode = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// ===== Populate Currency Dropdowns =====
const populateCurrencies = () => {
    for (let currCode in countryList) {
        // Create option for FROM currency
        const optionFrom = document.createElement("option");
        optionFrom.value = currCode;
        optionFrom.text = currCode;
        if (currCode === "USD") {
            optionFrom.selected = true;
        }
        fromCurrency.append(optionFrom);

        // Create option for TO currency
        const optionTo = document.createElement("option");
        optionTo.value = currCode;
        optionTo.text = currCode;
        if (currCode === "INR") {
            optionTo.selected = true;
        }
        toCurrency.append(optionTo);
    }
};

// ===== Update Flag Image =====
const updateFlag = (selectElement) => {
    const currCode = selectElement.value;
    const countryCode = countryList[currCode];
    const newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    
    if (selectElement === fromCurrency) {
        fromFlag.src = newSrc;
    } else {
        toFlag.src = newSrc;
    }
};

// ===== Display Result =====
const displayResult = (amount, rate, fromCode, toCode) => {
    const convertedAmount = (amount * rate).toFixed(2);
    resultContent.innerHTML = `
        <div class="result-display">
            <div class="result-amount">${convertedAmount}</div>
            <div class="result-currency">${fromCode} → ${toCode}</div>
            <div class="result-equals">${amount} ${fromCode} = ${convertedAmount} ${toCode}</div>
        </div>
    `;
};

// ===== Display Error =====
const displayError = (message) => {
    resultContent.innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            <p>${message}</p>
        </div>
    `;
};

// ===== Display Loading =====
const displayLoading = () => {
    resultContent.innerHTML = `
        <div class="loading-placeholder">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Converting...</p>
        </div>
    `;
};

// ===== Update Exchange Rate =====
const updateExchangeRate = async () => {
    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Validate amount
    if (!amount || amount <= 0) {
        displayError("Please enter a valid amount");
        return;
    }

    displayLoading();
    convertBtn.classList.add("loading");

    try {
        const url = `${BASE_URL}/${from}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.result !== "success") {
            throw new Error("Invalid API response");
        }

        const rate = data.rates[to];

        if (!rate) {
            displayError("Currency not supported");
            return;
        }

        displayResult(amount, rate, from, to);

        // Update rate info
        rateInfo.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
        const time = new Date().toLocaleTimeString();
        lastUpdate.textContent = `Last updated: ${time}`;

    } catch (error) {
        console.error("Error:", error);
        displayError(`Error: ${error.message}`);
        rateInfo.textContent = "Failed to fetch exchange rate";
    } finally {
        convertBtn.classList.remove("loading");
    }
};

// ===== Swap Currencies =====
const swapCurrencies = () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    updateFlag(fromCurrency);
    updateFlag(toCurrency);

    // Trigger conversion if amount is valid
    if (amountInput.value && amountInput.value > 0) {
        updateExchangeRate();
    }
};

// ===== Event Listeners =====
converterForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

convertBtn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

fromCurrency.addEventListener("change", () => {
    updateFlag(fromCurrency);
    if (amountInput.value && amountInput.value > 0) {
        updateExchangeRate();
    }
});

toCurrency.addEventListener("change", () => {
    updateFlag(toCurrency);
    if (amountInput.value && amountInput.value > 0) {
        updateExchangeRate();
    }
});

amountInput.addEventListener("input", (evt) => {
    const value = parseFloat(evt.target.value);
    if (value > 0) {
        updateExchangeRate();
    }
});

swapBtn.addEventListener("click", (evt) => {
    evt.preventDefault();
    swapCurrencies();
});

// ===== Initialize on Page Load =====
window.addEventListener("load", () => {
    initializeTheme();
    populateCurrencies();
    updateFlag(fromCurrency);
    updateFlag(toCurrency);
    updateExchangeRate();
});
