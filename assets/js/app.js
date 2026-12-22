const cl = console.log;

const safariForm = document.getElementById('safariForm');
const nameControl = document.getElementById('name');
const mobileControl = document.getElementById('mobile');
const emailControl = document.getElementById('email');
const vehicleControl = document.getElementById('vehicle');
const visitorsControl = document.getElementById('visitors');
const dateControl = document.getElementById('date');
const timeControl = document.getElementById('time');
const statusControl = document.getElementById('status');
const zoneControl = document.getElementById('zone');
const submitBtn = document.getElementById('submitbtn');
const updateBtn = document.getElementById('updateBtn');
const safariContainer = document.getElementById('safariContainer');

let safariArr = [
    {
        touristId : 101,
        name : 'Neha Bora',
        mobile : '1234567890',
        email : 'nb@gmail.com',
        vehicle : 'Safari Gypsy',
        visitors : '4',
        date : '2027-04-22',
        time : 'Morning',
        status: 'Confirmed',
        zone : 'Buffer Zone'
    },
    {
        touristId : 102,
        name : 'Willium',
        mobile : '9876543210',
        email : 'wm@gmail.com',
        vehicle : 'Safari Gypsy',
        visitors : '5',
        date : '2027-02-02',
        time : 'Afternoon',
        status:'Pending',
        zone : 'Core Zone'
    },
    {
        touristId : 103,
        name : 'Soufiya',
        mobile : '2345678902',
        email : 'soufi@gmail.com',
        vehicle : 'Safari Bus',
        visitors : '3',
        date : '2028-05-15',
        time : 'Morning',
        status:'Confirmed',
        zone : 'Buffer Zone'
    }
];

// Local storage

if(localStorage.getItem('safariArr')){
    safariArr = JSON.parse(localStorage.getItem('safariArr'));
}else{
    localStorage.setItem('safariArr',JSON.stringify(safariArr));
}

// Read function
 function createTable(Arr){
    let result = '';
    Arr.forEach((tourist,i)=>{
        result += `
              <tr>
                 <td>${i+1}</td>
                 <td>${tourist.name}</td>
                 <td>${tourist.mobile}</td>
                 <td>${tourist.email}</td>
                 <td>${tourist.vehicle}</td>
                 <td>${tourist.visitors}</td>
                 <td>${tourist.date}</td>
                 <td>${tourist.time}</td>
                 <td>${tourist.status}</td>
                 <td>${tourist.zone}</td>

                 <td>
                   <button class='btn btn-info' data-id="${tourist.touristId}"
                   onclick="onEdit(this)">Edit</button>
                 </td>

                 <td>
                    <button class='btn btn-danger' data-id="${tourist.touristId}"
                    onclick="onRemove(this)">Remove</button>
                 </td>
              </tr>`
    });
    safariContainer.innerHTML = result;
 }
 createTable(safariArr);



// Delete Functionality

function onRemove(ele) {

    let getconfirm = confirm("Are you sure you want to delete this tourist?");

    if (getconfirm) {
        let REMOVE_ID = ele.dataset.id;

        let removeIndex = safariArr.findIndex(tourist => {
            return tourist.touristId == REMOVE_ID;
        });

        if (removeIndex !== -1) {
            safariArr.splice(removeIndex, 1);
        }

        localStorage.setItem("safariArr", JSON.stringify(safariArr));

        createTable(safariArr);
        safariForm.reset(); 

        Swal.fire({
            title: `The booking deleted successfully!!!`,
            text: "success",
            timer: "3000"
        });

    }
}

    // Create function 
 function onAddBtn(eve){
    eve.preventDefault();

    let safariObj = {
        touristId : crypto.randomUUID(),
        name : nameControl.value,
        mobile : mobileControl.value,
        email : emailControl.value,
        vehicle : vehicleControl.value,
        visitors : visitorsControl.value,
        date : dateControl.value,
        time : timeControl.value,
        status : statusControl.value,
        zone : zoneControl.value 
    };

    cl(safariObj);

    safariArr.push(safariObj);

    localStorage.setItem('safariArr',JSON.stringify(safariArr));

    createTable(safariArr);

    safariForm.reset()

     Swal.fire({
            title: `The booking added successfully!!!`,
            text: "success",
            timer: "3000"
        });
 }


 //Edit function

 let editId;

function onEdit(element) {

    editId = element.getAttribute('data-id');

    let getObj = safariArr.find(tourist => {
        return tourist.touristId == editId;
    });

    if (!getObj) return;

    nameControl.value = getObj.name;
    mobileControl.value = getObj.mobile;
    emailControl.value = getObj.email;
    vehicleControl.value = getObj.vehicle;
    visitorsControl.value = getObj.visitors;
    dateControl.value = getObj.date;
    timeControl.value = getObj.time;
    statusControl.value = getObj.status;
    zoneControl.value = getObj.zone;

    submitBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
}


// Update function

function onUpdate() {

    let getIndex = safariArr.findIndex(tourist => {
        return tourist.touristId == editId;
    });

    if (getIndex === -1) return;

    let updateObj = {

        touristId: editId,
        name: nameControl.value.trim(),
        mobile: mobileControl.value.trim(),
        email: emailControl.value.trim(),
        vehicle: vehicleControl.value,
        visitors: visitorsControl.value,
        date: dateControl.value,
        time: timeControl.value,
        status: statusControl.value,
        zone: zoneControl.value

    };

    safariArr[getIndex] = updateObj;

    localStorage.setItem("safariArr", JSON.stringify(safariArr));

    createTable(safariArr);

    safariForm.reset();

    submitBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");

    editId = null;

    Swal.fire({
        title: "Booking updated successfully!",
        icon: "success",
        timer: 2000
    });
}


safariForm.addEventListener("submit",onAddBtn);
updateBtn.addEventListener("click", onUpdate);