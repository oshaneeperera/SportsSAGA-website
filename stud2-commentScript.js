document.getElementById("commentsForm").addEventListener("submit", function(event){
  event.preventDefault();

  var errorBox = document.getElementById("errorBox");
  errorBox.innerHTML = '';

  var rate = document.querySelector('input[name="rate"]:checked');
  var comment = document.getElementById("comment").value;
  var overallRate = parseInt(document.getElementById("overallRate").value);
  var purpose = document.getElementById("purpose").value;
  var navigation = document.querySelector('input[name="navigation"]:checked');
  var challenges = document.getElementById("challenges").value;
  var helpful = document.querySelector('input[name="helpful"]:checked');
  var task1 = document.getElementById("task1").value;
  var task2 = document.getElementById("task2").value;
  var improvement = document.getElementById("improvement").value;

  if (!rate) {
    showError("Please select a rating.", "rate");
  } else if (comment === "") {
    showError("Please provide a comment.", "comment");
  } else if (overallRate === "0") {
    showError("Please rate from 1 to 10.", "overallRate");
  } else if (purpose === "") {
    showError("Please provide the purpose of your visit.", "purpose");
  } else if (!navigation) {
    showError("Please select whether you found it easy to navigate.", "navigation");
  } else if (challenges === "") {
    showError("Please provide any challenges you faced.", "challenges");
  } else if (!helpful) {
    showError("Please select whether you found the content helpful.", "helpful");
  } else if (task1 === "select") {
      showError("Please select options for task completion.", "task1");
  } else if (task2 === "select") {
    showError("Please select options for task completion.", "task2");
  } else if (improvement.trim() === "") {
    showError("Please provide suggestions for improvements.", "improvement");
  } else {

    var emailLink = "mailto:dinithideraniyagala@gmail.com" +
                    "?subject=Comment Forum" +
                    "&body=" + "Rate :"+ encodeURIComponent(rate.value) + "%0A" + 
                    "Comment :"+ encodeURIComponent(comment) + "%0A" + 
                    "Overall rate :"+ encodeURIComponent(overallRate)  +  "%0A" + 
                    "Purpose :" + encodeURIComponent(purpose) + "%0A" + 
                    "Navigation :"+ encodeURIComponent(navigation.value) + "%0A" + 
                    "Challenges :"+ encodeURIComponent(challenges) + "%0A" +
                    "Helpfulness of content :"+ encodeURIComponent(helpful.value) +"%0A" +
                    "How he completed this task :"+ encodeURIComponent(task1.value) + "%0A" +
                    "How he would like to complete the task :"+ encodeURIComponent(task2.value) + "%0A" +
                    "Improvements :"+ encodeURIComponent(improvement) + "%0A";

    window.location.href = emailLink;
    window.location.href = "stud2-successComment.html";
  }
});

function showError(message, fieldId) {
  var errorContainer = document.getElementById("errorBox");
  var errorElement = document.createElement("p");
  errorElement.classList.add("error");
  errorElement.innerText = message;

  var field = document.getElementById(fieldId);
  field.classList.add("error-field");

  errorContainer.appendChild(errorElement);
}