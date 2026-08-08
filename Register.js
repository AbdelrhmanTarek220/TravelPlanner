
let budget = document.getElementById("budget");
let budgetValue = document.getElementById("budgetValue");

budget.oninput = function () {
    budgetValue.textContent = budget.value;
};

//--------------------------------------------
