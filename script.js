let tipPercentage = 15;

let billAmountInput = document.querySelector("#bill-amount");
let customerCountInput = document.querySelector("#customerCount");
let customTipInput = document.querySelector("#custom-tip-percentage");
let customTipWrap = document.querySelector(".custom-tip-wrap");
let billPerPerson = document.querySelector("#bill-per-person");
let tipPerPerson = document.querySelector("#tip-per-person");
let totalPerPerson = document.querySelector("#total-per-person");
let tipButtons = document.querySelectorAll(".tip-btn");
let customButton = document.querySelector("#custom-btn");
let calculateTipButton = document.querySelector("#calculate-tip-button");
let resetButton = document.querySelector("#reset-button");

let customerErrorMsg = document.querySelector("#customer-error");
let billErrorMsg = document.querySelector("#bill-error");

// Round-off to 2 d.p.
const roundOff = (n) => "NGN " + n.toFixed(2);

// Set active tip button
const setActiveBtn = (val) => {
  tipButtons.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.tip) === val);
  });
};

const calculate = () => {
  const billAmount = +billAmountInput.value || 0;
  const customerCount = customerCountInput.value || 1;
  const tipAmount = billAmount * (tipPercentage * 0.01);
  const totalAmount = billAmount + tipAmount;

  let valid = true;

  // Bill Amount < 0
  if (billAmountInput.value !== "" && billAmount < 0) {
    billAmountInput.classList.add("error.msg");
    billErrorMsg.classList.add("visible");
    valid = false;
  } else {
    billAmountInput.classList.remove("error-msg");
    billErrorMsg.classList.remove("visible");
  }

  // Number of Customers < 1
  if (customerCount < 1) {
    customerCountInput.classList.add("error-msg");
    customerErrorMsg.classList.add("visible");
    valid = false;
  } else {
    customerCountInput.classList.remove("error.msg");
    customerErrorMsg.classList.remove("visible");
  }

  if (!valid) return;

  tipPerPerson.textContent = roundOff(tipAmount / customerCount);
  billPerPerson.textContent = roundOff(billAmount / customerCount);
  totalPerPerson.textContent = roundOff(totalAmount / customerCount);
};

// Calculate Button
calculateTipButton.addEventListener("click", calculate);

// Reset Button
resetButton.addEventListener("click", () => {
  billAmountInput.value = "";
  customerCountInput.value = "";
  customTipInput.value = "";

  tipPercentage = 15;
  setActiveBtn(15);

  [billAmountInput, customerCountInput].forEach((e) =>
    e.classList.remove("error")
  );
  [billErrorMsg, customerErrorMsg].forEach((e) =>
    e.classList.remove("visible")
  );

  tipPerPerson.textContent = "NGN 0.00";
  billPerPerson.textContent = "NGN 0.00";
  totalPerPerson.textContent = "NGN 0.00";
});

// Tip Buttons
tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipPercentage = Number(btn.dataset.tip);
    customTipInput.value = "";
    setActiveBtn(tipPercentage);
  });
});

// Custom Button — toggles the custom tip input
customButton.addEventListener("click", () => {
  customTipWrap.classList.toggle("hidden");
});

// Custom Tip Input
customTipInput.addEventListener("input", () => {
  const val = parseFloat(customTipInput.value);
  if (!isNaN(val) && val >= 0) {
    tipPercentage = val;
    setActiveBtn(-1);
  }
});