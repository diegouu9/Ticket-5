
document.getElementById("isPaid").addEventListener("change", function () {
  let label = document.getElementById("paidLabel");
  if (document.getElementById("isPaid").checked) {
    label.textContent = "Paid";
    label.style.color = "#4f8ef7";
  } else {
    label.textContent = "Not Paid";
    label.style.color = "#7a7f99";
  }
});

document.getElementById("planBasic").addEventListener("change", updatePlanHighlight);
document.getElementById("planPremium").addEventListener("change", updatePlanHighlight);

function updatePlanHighlight() {
  document.getElementById("labelBasic").classList.remove("selected");
  document.getElementById("labelPremium").classList.remove("selected");

  if (document.getElementById("planBasic").checked) {
    document.getElementById("labelBasic").classList.add("selected");
  }
  if (document.getElementById("planPremium").checked) {
    document.getElementById("labelPremium").classList.add("selected");
  }
}

document.getElementById("labelBasic").classList.add("selected");

function checkAccess() {

  let isPaid = document.getElementById("isPaid").checked;
  let plan   = document.getElementById("planBasic").checked ? "basic" : "premium";

  let accessLevel = "";

  if (!isPaid) {
    accessLevel = "blocked";
  }

  if (isPaid && plan == "basic") {
    accessLevel = "limited";
  }

  if (isPaid && plan == "premium") {
    accessLevel = "full";
  }

  let messages = {
    blocked: "Access Blocked — Payment required.",
    limited: "Limited Access — Basic plan active.",
    full:    "Full Access — Premium plan active."
  };

  let div = document.getElementById("resultado");
  div.className = "result " + accessLevel;
  div.innerHTML = messages[accessLevel];
}