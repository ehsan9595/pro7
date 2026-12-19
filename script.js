// DOM

const getBtn = document.getElementById("getBtn");
const postBtn = document.getElementById("postBtn");
const patchBtn = document.getElementById("patchBtn");
const putBtn = document.getElementById("putBtn");
const deleteBtn = document.getElementById("deleteBtn");

const guest = document.getElementById("guest");
const room = document.getElementById("room");
const nights = document.getElementById("nights");
const bookingId = document.getElementById("bookingId");
const status = document.getElementById("status");
const message = document.getElementById("message");
const bookingList = document.getElementById("bookingList");

const api = "https://jsonplaceholder.typicode.com/posts";


// GET - دریافت رزروها

async function getBookings() {

    let response = await fetch(api);

    let data = await response.json();

    bookingList.textContent = "";

    for (let i = 0; i < data.length; i++) {

        bookingList.textContent += data[i].title + "\n";

    }
}


// POST - ثبت رزرو

async function createBooking() {

    let newBooking = {
        guest: guest.value,
        room: room.value,
        nights: nights.value,
        status: status.value
    };

    let response = await fetch(api, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(newBooking)

    });

    if (response.ok) {
        message.textContent = "رزرو با موفقیت ثبت شد";
    } else {
        message.textContent = "خطا در ثبت رزرو";
    }
}


// PATCH - تغییر وضعیت رزرو

async function updateBooking() {

    let id = bookingId.value;

    let updatedBooking = {
        status: status.value
    };

    let response = await fetch(`${api}/${id}`, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(updatedBooking)

    });

    if (response.ok) {
        message.textContent = "وضعیت رزرو تغییر کرد";
    } else {
        message.textContent = "خطا در تغییر وضعیت";
    }
}


// PUT - ویرایش کامل رزرو

async function editBooking() {

    let id = bookingId.value;

    let editedBooking = {
        guest: guest.value,
        room: room.value,
        nights: nights.value,
        status: status.value
    };

    let response = await fetch(`${api}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(editedBooking)

    });

    if (response.ok) {
        message.textContent = "رزرو ویرایش شد";
    } else {
        message.textContent = "خطا در ویرایش رزرو";
    }
}


// DELETE - حذف رزرو

async function deleteBooking() {

    let id = bookingId.value;

    let response = await fetch(`${api}/${id}`, {

        method: "DELETE"

    });

    if (response.ok) {
        message.textContent = "رزرو حذف شد";
    } else {
        message.textContent = "خطا در حذف رزرو";
    }
}


// EVENTS

getBtn.addEventListener("click", getBookings);

postBtn.addEventListener("click", createBooking);

patchBtn.addEventListener("click", updateBooking);

putBtn.addEventListener("click", editBooking);

deleteBtn.addEventListener("click", deleteBooking);