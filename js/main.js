var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var favoriteContact = document.getElementById("favoriteContact");
var emergencyContact = document.getElementById("emergencyContact");
var saveBtn = document.getElementById("saveBtn");
var contactsContainer = document.getElementById("contactsContainer");
var emptyState = document.getElementById("emptyState");
saveBtn.addEventListener("click", function () { addContact(); });

// localStorage --------------------------------------------

var contactsList = [];
if (localStorage.getItem("contacts") != null) {
  contactsList = JSON.parse(localStorage.getItem("contacts")
  );

  displayContacts();
  addFavContact();
  addEmergContact();
  countContacts();
  totalFav();
  totalEmerg();

  emptyState.classList.remove("d-flex");
  emptyState.classList.add("d-none");
}
//------------------------------------------------------------------------------------------

//       addContact------------------------------------------------------------------

function addContact() {

  var name = contactName.value;
  var phone = contactPhone.value;
  var email = contactEmail.value;
  var address = contactAddress.value;
  var group = contactGroup.value;
  var notes = contactNotes.value;
  var isFavorite = favoriteContact.checked;
  var isEmergency = emergencyContact.checked;

  emptyState.classList.remove("d-flex");
  emptyState.classList.add("d-none");

  var contact = {
    contactName: name,
    contactPhone: phone,
    contactEmail: email,
    contactAddress: address,
    contactGroup: group,
    contactNotes: notes,
    isFavorite: isFavorite,
    isEmergency: isEmergency,
  };

  contactsList.push(contact);

  localStorage.setItem("contacts", JSON.stringify(contactsList)
  );

  var modal = bootstrap.Modal.getInstance(document.getElementById("contactModal")
  );

  modal.hide();

  clearModel();
  displayContacts();
  addFavContact();
  addEmergContact();
  countContacts();
  totalFav();
  totalEmerg()
}
//   clearModal------------------------------------------------------------------
function clearModel() {
  document.getElementById("contactName").value = "";
  document.getElementById("contactPhone").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactAddress").value = "";
  document.getElementById("contactNotes").value = "";
  document.getElementById("contactGroup").selectedIndex = 0;
  document.getElementById("favoriteContact").checked = false;
  document.getElementById("emergencyContact").checked = false;
}

//    displayContacts------------------------------------------------------------------
function displayContacts() {
  var cartona = "";

  for (var i = 0; i < contactsList.length; i++) {
    cartona += `
      <div class="col-md-6 mb-3">
        <div class="contact-inner">
          
          <div class="d-flex gap-2">
            <div
              class="letter-class text-white rounded-3 d-flex justify-content-center align-items-center fw-bold"
            >
              ${getInitials(contactsList[i].contactName)}
            </div>

            <div class="d-flex flex-column">
              <h3 class="mb-1">
                ${contactsList[i].contactName}
              </h3>

              <div class="d-flex gap-1 align-items-center">
                <i class="fas fa-phone"></i>
                <h4 class="mb-0">
                  ${contactsList[i].contactPhone}
                </h4>
              </div>
            </div>
          </div>

          <div class="d-flex gap-2 mt-3 mb-2 align-items-center">
            <i class="fa-solid fa-envelope"></i>
            <h4 class="mb-0">
              ${contactsList[i].contactEmail}
            </h4>
          </div>

          <div class="d-flex gap-2 mb-3 align-items-center">
            <i class="fa-solid fa-location-dot"></i>
            <h4 class="mb-0">
              ${contactsList[i].contactAddress}
            </h4>
          </div>

         ${contactsList[i].contactGroup.trim() ?
        `<span class="group badge d-flex align-items-center justify-content-center py-1 mb-2">
          ${contactsList[i].contactGroup}</span>` : ""
      }

         ${contactsList[i].isEmergency
        ? `<span class="badge bg-danger w-auto d-flex align-items-center gap-1"> <i class="fas fa-heart-pulse"></i>
              <span class="emergency">Emergency</span>
              </span>  ` : ""}
          </div>

          <div
            class="card-footer d-flex justify-content-between mt-3 p-2 rounded-4"
          >
            <div class="d-flex gap-3">
              <i class="fas fa-phone"></i>
              <i class="fa-solid fa-envelope"></i>
            </div>

          <div class="d-flex gap-3">

             ${contactsList[i].isFavorite ? `<i class="fas fa-star text-warning"></i>` : `<i class="fas fa-star text-warning-emphasis"></i>`}

             ${contactsList[i].isEmergency ? `<i class="fas fa-heart-pulse text-danger"></i>`
        : `<i class="fas fa-heart text-danger-emphasis"></i>`
      }


      <i class="fas fa-pen text-primary"></i>
      <i class="fa-solid fa-trash text-danger" onclick="deleteContact(${i})"></i>

      </div>
      </div>
      </div>
      </div>
    `;
  }

  contactsContainer.innerHTML = cartona;
}

// addContactToFavoirites------------------------------------------------------------------

function addFavContact() {
  var favList = "";
  var favContainer = document.getElementById("favContact");

  console.log("fav function running");

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isFavorite) {
      favList += `
        <div class="d-flex gap-2 justify-content-between align-items-center mb-3 px-3 py-1">
          
          <div class="letterClass text-white rounded-3 d-flex justify-content-center align-items-center fw-bold">
            ${getInitials(contactsList[i].contactName)}
          </div>

          <div class="d-flex flex-column flex-grow-1">
            <h6 class="mb-1">${contactsList[i].contactName}</h6>

            <div class="favIcon d-flex gap-1 align-items-center">
              <i class="fas fa-phone"></i>
              <small>${contactsList[i].contactPhone}</small>
            </div>
          </div>

          <div class="call-icon">
            <i class="fas fa-phone"></i>
          </div>

        </div>
      `;
    }
  }

  if (favList.trim() === "") {
    favContainer.innerHTML = ``;
  } else {
    favContainer.classList.remove("d-flex");
    favContainer.innerHTML = favList;
  }
}

// addContactToEmergency------------------------------------------------------------------

function addEmergContact() {
  var emergList = "";
  var emergContainer = document.getElementById("emergContact");

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isEmergency) {
      emergList += `
        <div class="d-flex gap-2 justify-content-between align-items-center mb-3 px-3 py-1">
          
          <div class="letterClass text-white rounded-3 d-flex justify-content-center align-items-center fw-bold">
            ${getInitials(contactsList[i].contactName)}
          </div>

          <div class="d-flex flex-column flex-grow-1">
            <h6 class="mb-1">${contactsList[i].contactName}</h6>

            <div class="favIcon d-flex gap-1 align-items-center">
              <i class="fas fa-phone"></i>
              <small>${contactsList[i].contactPhone}</small>
            </div>
          </div>

          <div class="call-icon">
            <i class="fas fa-phone"></i>
          </div>

        </div>
      `;
    }
  }
  if (emergList.trim() === "") {
    emergContainer.innerHTML = ``;
  } else {
    emergContainer.classList.remove("d-flex");
    emergContainer.innerHTML = emergList;
  }
}

// numberOfTotalContact------------------------------------------------------------------

function countContacts() {
  document.getElementById("total-contact").innerHTML =
    contactsList.length;
}

// numberOfTotalFavContact------------------------------------------------------------------

function totalFav() {
  var favCount = 0;

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isFavorite) {
      favCount++;
    }
  }

  document.getElementById("fav-contact").innerHTML =
    favCount;
}

// numberOfTotalEmergContact------------------------------------------------------------------

function totalEmerg() {
  var emergCount = 0;

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isEmergency) {
      emergCount++;
    }
  }

  document.getElementById("emerg-contact").innerHTML =
    emergCount;
}
// choose the first letter of name ------------------------------------------------------------

function getInitials(name) {
  if (!name.trim()) return "?";
  return name
    .trim()
    .split(" ")
    .filter(word => word !== "")
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join("");
}

// searchFunction------------------------------------------------------------------

function searchAboutContact() {
  var searchValue = document.getElementById("searchInput").value.toLowerCase();

  var cartona = "";

  for (var i = 0; i < contactsList.length; i++) {
    if (
      contactsList[i].contactName
        .toLowerCase()
        .includes(searchValue)
    ) {
      cartona += `
      <div class="col-md-6 mb-3">
        <div class="contact-inner">
          
          <div class="d-flex gap-2">
            <div
              class="letter-class text-white rounded-3 d-flex justify-content-center align-items-center fw-bold"
            >
              ${getInitials(contactsList[i].contactName)}
            </div>

            <div class="d-flex flex-column">
              <h3 class="mb-1">
                ${contactsList[i].contactName}
              </h3>

              <div class="d-flex gap-1 align-items-center">
                <i class="fas fa-phone"></i>
                <h4 class="mb-0">
                  ${contactsList[i].contactPhone}
                </h4>
              </div>
            </div>
          </div>

          <div class="d-flex gap-2 mt-3 mb-2 align-items-center">
            <i class="fa-solid fa-envelope"></i>
            <h4 class="mb-0">
              ${contactsList[i].contactEmail}
            </h4>
          </div>

          <div class="d-flex gap-2 mb-3 align-items-center">
            <i class="fa-solid fa-location-dot"></i>
            <h4 class="mb-0">
              ${contactsList[i].contactAddress}
            </h4>
          </div>

          <div class="d-flex gap-2 flex-wrap">
            <span class="group badge d-flex align-items-center justify-content-center py-1">
              ${contactsList[i].contactGroup}
            </span>

            ${contactsList[i].isEmergency
          ? `
              <span class="badge bg-danger d-flex align-items-center gap-1">
                <i class="fas fa-heart-pulse"></i>
                <span>Emergency</span>
              </span>
            `
          : ""}
          </div>

          <div
            class="card-footer d-flex justify-content-between mt-3 p-2 rounded-4"
          >
            <div class="d-flex gap-3">
              <i class="fas fa-phone"></i>
              <i class="fa-solid fa-envelope"></i>
            </div>

          <div class="d-flex gap-3">

             ${contactsList[i].isFavorite ? `<i class="fas fa-star text-warning"></i>` : `<i class="fas fa-star"></i>`}

             ${contactsList[i].isEmergency ? `<i class="fas fa-heart-pulse text-danger"></i>`
          : `<i class="fas fa-heart text-white"></i>`
        }

             <i class="fas fa-pen text-primary"></i>
               <i class="fa-solid fa-trash text-danger"></i>

</div>
          </div>

        </div>
      </div>
    `;

    }
  }

  contactsContainer.innerHTML = cartona;
}

//deleteContact------------------------------------------------------------------

function deleteContact(index) {
  contactsList.splice(index, 1);

  localStorage.setItem(
    "contacts",
    JSON.stringify(contactsList)
  );

  displayContacts();
  addFavContact();
  addEmergContact();

  countContacts();
  totalFav();
  totalEmerg();

  if (contactsList.length === 0) {
    emptyState.classList.remove("d-none");
    emptyState.classList.add("d-flex");
  }
}
