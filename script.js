var addContactBtn = document.querySelector('.add_groups_btn_add');
var addContactsPanel = document.querySelector('.add_groups_panel');
var filter = document.querySelector('.filter');
var groupsWrapper = document.querySelector('.add_grouaps_wrapper');
var contactsWrapper = document.querySelector('.add_contacts_wrapper');
var openGroupContacts = document.querySelector('.open_groups');
var closeGroupContacts = document.querySelector('.add_groups_close');
var openContacts = document.querySelector('.add_contacts');
var closeContacts = document.querySelector('.add_contacts_close');
var saveGroup = document.querySelector('.add_groups_btn_save');
var popUp = document.querySelector('.del_popup');
var windowContacns = document.querySelector('.ul_group_main');
var stateText = document.querySelector('.state_text');
var alertMessage = document.querySelector('.alert');
var wrapper = document.querySelector('.wrapper');
var groupsMob = document.querySelector('.groups_mob');
var contactsMob = document.querySelector('.contacts_mob');
var addGroupsClose = document.querySelector('.add_groups_close_mob');
var addContClose = document.querySelector('.add_contacts_close_mob');
var allGroup = [];
var oobjects = [];
var groupCollection = [];
var nameValue = '';
groupsMob.addEventListener('click', function () {
    openSidebar(groupsWrapper);
});
addGroupsClose.addEventListener('click', function () {
    closeSidebar(groupsWrapper);
});
contactsMob.addEventListener('click', function () {
    openSidebar(contactsWrapper);
});
addContClose.addEventListener('click', function () {
    closeSidebar(contactsWrapper);
});
function openSidebar(sidebar) {
    if (window.innerWidth < 500) {
        sidebar.style.transform = 'translateX(0)';
        sidebar.style.transition = 'ease-out 0.3s';
    }
    else {
        sidebar.style.transform = 'translateX(0)';
        sidebar.style.transition = 'ease-out 0.3s';
    }
}
function closeSidebar(sidebar) {
    if (window.innerWidth < 500) {
        sidebar.style.transform = 'translateX(100%)';
        sidebar.style.transition = 'ease-out 0.3s';
    }
    else {
        sidebar.style.transform = 'translateX(-100%)';
        sidebar.style.transition = 'ease-out 0.3s';
    }
}
openGroupContacts.addEventListener('click', function () {
    openSidebar(groupsWrapper);
    filter.style.display = 'flex';
});
closeGroupContacts.addEventListener('click', function () {
    closeSidebar(groupsWrapper);
    filter.style.display = 'none';
});
openContacts.addEventListener('click', function () {
    openSidebar(contactsWrapper);
    filter.style.display = 'flex';
});
closeContacts.addEventListener('click', function () {
    closeSidebar(contactsWrapper);
    filter.style.display = 'none';
});
function addFormGroup() {
    var contactsForm = document.createElement('div');
    contactsForm.classList.add('contact_item');
    contactsForm.innerHTML = "\n        <input id=\"name_grupp\" type=\"text\" value=\"\" placeholder=\"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\">\n        <div class=\"del_contacts_form\">\n            <svg width=\"16\" height=\"20\" viewBox=\"0 0 16 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path opacity=\"0.3\" d=\"M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z\" fill=\"black\"/>\n            </svg>\n        </div>";
    addContactsPanel.appendChild(contactsForm);
    getValue();
    var delFormGroup = contactsForm.querySelector('.del_contacts_form');
    delFormGroup.addEventListener('click', function () {
        delGroupForm();
        addContactBtn.addEventListener('click', addFormGroup);
    });
    addContactBtn.removeEventListener('click', addFormGroup);
}
addContactBtn.addEventListener('click', addFormGroup);
function getValue() {
    var name = document.querySelector('#name_grupp');
    name.addEventListener('input', function (e) {
        nameValue = e.target.value;
    });
}
function delGroupForm() {
    var item = document.querySelector('.contact_item');
    if (item) {
        item.remove();
    }
}
function groupSave(name) {
    var searchTerm = name.toLowerCase();
    var nameTolowerCase = allGroup.find(function (name) { return name.name.toLowerCase() === searchTerm; });
    if (nameTolowerCase) {
        alert('такая группа уже есть');
    }
    else {
        var obj = { name: name };
        allGroup.push(obj);
        addGroupToPanel();
        closeSidebar(groupsWrapper);
        filter.style.display = 'none';
    }
}
function addGroupToPanel() {
    var groupItem = document.createElement('li');
    groupItem.setAttribute('name', nameValue);
    groupItem.classList.add('group_item');
    groupItem.innerHTML = "\n        <div class=\"group_name\">".concat(nameValue, "</div>\n        <div class=\"del_group_item\">\n            <svg width=\"16\" height=\"20\" viewBox=\"0 0 16 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path opacity=\"0.3\" d=\"M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z\" fill=\"black\"/>\n            </svg>\n        </div>");
    addContactsPanel.appendChild(groupItem);
}
addContactsPanel.addEventListener('click', function (e) {
    var target = e.target;
    delGroupItemHandler(target);
});
function delGroupItemHandler(e) {
    var delGroupItemElement = e.closest('.del_group_item');
    if (delGroupItemElement) {
        closeSidebar(groupsWrapper);
        popUp.style.display = 'flex';
        var confirmBtn = document.querySelector('.delgroup_confirm');
        var cancelBtn = document.querySelector('.cancel');
        var closPopUpBtn = document.querySelector('.clos_popup');
        cancelBtn.addEventListener('click', function () {
            popUp.style.display = 'none';
            openSidebar(groupsWrapper);
        });
        closPopUpBtn.addEventListener('click', function () {
            popUp.style.display = 'none';
            openSidebar(groupsWrapper);
        });
        confirmBtn.addEventListener('click', function () {
            var parent = e.closest('li');
            var name = parent.getAttribute('name');
            var groupMain = document.getElementById(name);
            if (groupMain) {
                groupMain.remove();
            }
            for (var i = allGroup.length - 1; i >= 0; i--) {
                if (allGroup[i].name === name) {
                    allGroup.splice(i, 1);
                }
            }
            populateGroupDropdown();
            parent.remove();
            popUp.style.display = 'none';
            filter.style.display = 'none';
            openSidebar(groupsWrapper);
            filter.style.display = 'flex';
        });
    }
}
saveGroup.addEventListener('click', function () {
    if (nameValue) {
        groupSave(nameValue);
        delGroupForm();
        addContactBtn.addEventListener('click', addFormGroup);
        nameValue = '';
    }
    else {
        alert('вы не ввели название');
    }
    populateGroupDropdown();
});
function addContact(name, phone, group) {
    populateGroupDropdown();
    var nameInput = document.querySelector('#name');
    var phoneInput = document.querySelector('#phone');
    var errorOne = document.querySelector('.error_one');
    var errorTwo = document.querySelector('.error_two');
    if (name === '') {
        showError(errorOne, nameInput);
    }
    else {
        hideError(errorOne, nameInput);
    }
    if (phone === '') {
        showError(errorTwo, phoneInput);
    }
    else {
        hideError(errorTwo, phoneInput);
    }
    if (group === '' || group === null) {
        alert('Выберите или создайте группу');
    }
    if (phone !== '' && name !== '' && group !== null) {
        var newContact = { name: name, phone: phone, group: group };
        oobjects.push(newContact);
        showGroupMain(name, phone, group);
        if (nameInput)
            nameInput.value = '';
        if (phoneInput)
            phoneInput.value = '';
    }
}
function showError(err, input) {
    err.style.display = 'block';
    input.style.transition = 'ease-out 0.3s';
    err.style.top = '0';
    err.style.marginBottom = '16px';
    err.style.transition = 'ease-out 0.3s';
    input.style.border = '1px solid red';
}
function hideError(err, input) {
    err.style.display = 'block';
    err.style.top = '-25px';
    err.style.transition = 'ease-out 0.3s';
    err.style.marginBottom = '0';
    input.style.border = '1px solid transparent';
}
document.addEventListener('submit', function (e) {
    e.preventDefault();
    var formElement = document.querySelector('.form_c');
    var formData = new FormData(formElement);
    var name = formData.get('name');
    var phone = formData.get('phone');
    var group = formData.get('frisky-select');
    addContact(name, phone, group);
});
var allOpenAcc = document.querySelector('.ul_group_main');
allOpenAcc.addEventListener('click', function (e) {
    var target = e.target;
    if (target.classList.contains('group_main_arrow')) {
        var parent_1 = target.closest('.group_item_main');
        var arrow = parent_1.querySelector('.group_main_arrow');
        parent_1.classList.toggle('active');
        arrow.classList.toggle('rotate');
    }
});
function showGroupMain(name, phone, group) {
    var number = phone;
    var pattern = new RegExp("(^\\d{".concat(number.length % 10, "})(\\d{3})(\\d{3})(\\d{2})(\\d{2}$)"));
    var formattedNumber = number.replace(pattern, '+$1 ($2) $3-$4-$5');
    var parentAttribute = group;
    if (groupCollection.includes(parentAttribute)) {
        var parentShowTwo = document.querySelector("#".concat(parentAttribute, ">ul"));
        var itemContact = document.createElement('li');
        itemContact.innerHTML = "\n            <div class=\"name_contact_item\">".concat(name, "</div>\n            <div class=\"buttons_group\">\n                <div class=\"phone_contact_item\">").concat(formattedNumber, "</div>\n                <div class=\"change_text\">\n                    <svg width=\"38\" height=\"38\" viewBox=\"0 0 38 38\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n                    <rect opacity=\"0.1\" x=\"0.5\" y=\"0.5\" width=\"37\" height=\"37\" rx=\"5.5\" stroke=\"black\"/>\n                    <g clip-path=\"url(#clip0_8846_282)\">\n                    <path opacity=\"0.3\" d=\"M10 24.25V28H13.75L24.81 16.94L21.06 13.19L10 24.25ZM27.71 14.04C28.1 13.65 28.1 13.02 27.71 12.63L25.37 10.29C24.98 9.9 24.35 9.9 23.96 10.29L22.13 12.12L25.88 15.87L27.71 14.04Z\" fill=\"black\"/>\n                    </g>\n                    <defs>\n                    <clipPath id=\"clip0_8846_282\">\n                    <rect width=\"24\" height=\"24\" fill=\"white\" transform=\"translate(7 7)\"/>\n                    </clipPath>\n                    </defs>\n                    </svg>\n                </div>\n                <div class=\"del_group_item\">\n                    <svg width=\"16\" height=\"20\" viewBox=\"0 0 16 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n                    <path opacity=\"0.3\" d=\"M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z\" fill=\"black\"/>\n                    </svg>\n                </div>\n            </div>\n        ");
        parentShowTwo.appendChild(itemContact);
    }
    else {
        groupCollection.push(parentAttribute);
        var groupItem = document.createElement('div');
        groupItem.setAttribute('name', parentAttribute);
        groupItem.classList.add('group_item_main');
        groupItem.setAttribute('id', parentAttribute);
        groupItem.innerHTML = "\n            <div class=\"heder_item_group_main\">\n                <div class=\"group_name_main\">".concat(parentAttribute, "</div>\n                <img class=\"group_main_arrow\" src=\"./images/Keyboard arrow right.svg\" alt=\"\">\n            </div>\n            <ul class=\"item_main_group_ul\"></ul>\n        ");
        stateText.style.display = 'none';
        windowContacns.appendChild(groupItem);
        var parentShow = document.querySelector("#".concat(parentAttribute, ">ul"));
        var itemContact = document.createElement('li');
        itemContact.classList.add('parrentAttribute');
        itemContact.innerHTML = "\n            <div class=\"name_contact_item\">".concat(name, "</div>\n            <div class=\"buttons_group\">\n                <div class=\"phone_contact_item\">").concat(formattedNumber, "</div>\n                <div class=\"change_text\">\n                    <svg width=\"38\" height=\"38\" viewBox=\"0 0 38 38\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n                    <rect opacity=\"0.1\" x=\"0.5\" y=\"0.5\" width=\"37\" height=\"37\" rx=\"5.5\" stroke=\"black\"/>\n                    <g clip-path=\"url(#clip0_8846_282)\">\n                    <path opacity=\"0.3\" d=\"M10 24.25V28H13.75L24.81 16.94L21.06 13.19L10 24.25ZM27.71 14.04C28.1 13.65 28.1 13.02 27.71 12.63L25.37 10.29C24.98 9.9 24.35 9.9 23.96 10.29L22.13 12.12L25.88 15.87L27.71 14.04Z\" fill=\"black\"/>\n                    </g>\n                    <defs>\n                    <clipPath id=\"clip0_8846_282\">\n                    <rect width=\"24\" height=\"24\" fill=\"white\" transform=\"translate(7 7)\"/>\n                    </clipPath>\n                    </defs>\n                    </svg>\n                </div>\n                <div class=\"del_group_item\">\n                    <svg width=\"16\" height=\"20\" viewBox=\"0 0 16 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n                    <path opacity=\"0.3\" d=\"M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z\" fill=\"black\"/>\n                    </svg>\n                </div>\n            </div>\n        ");
        parentShow.appendChild(itemContact);
    }
    closeSidebar(contactsWrapper);
    filter.style.display = 'none';
    alertMessage.style.opacity = '1';
    var hideAlert = setTimeout(function () {
        alertMessage.style.opacity = '0';
    }, 1000);
}
wrapper.addEventListener('click', function (e) {
    var target = e.target;
    var delGroupItemElement = target.closest('.del_group_item');
    if (delGroupItemElement) {
        var itemCont = delGroupItemElement.closest('li');
        if (itemCont) {
            itemCont.remove();
        }
    }
});
function populateGroupDropdown() {
    var allOption = document.querySelectorAll('option');
    allOption.forEach(function (item, i) {
        if (i !== 0) {
            item.remove();
        }
    });
    allGroup.forEach(function (item) {
        var select = document.getElementById('custom-select');
        var option = document.createElement('option');
        option.textContent = item.name;
        option.setAttribute('value', item.name);
        select.appendChild(option);
    });
}
