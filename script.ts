
interface Group {
    name: string;
}

interface Contact {
    name: string;
    phone: string;
    group: string;
}


const addContactBtn = document.querySelector('.add_groups_btn_add') as HTMLElement;
const addContactsPanel = document.querySelector('.add_groups_panel') as HTMLElement;
const filter = document.querySelector('.filter') as HTMLElement;
const groupsWrapper = document.querySelector('.add_grouaps_wrapper') as HTMLElement;
const contactsWrapper = document.querySelector('.add_contacts_wrapper') as HTMLElement;
const openGroupContacts = document.querySelector('.open_groups') as HTMLElement;
const closeGroupContacts = document.querySelector('.add_groups_close') as HTMLElement;
const openContacts = document.querySelector('.add_contacts') as HTMLElement;
const closeContacts = document.querySelector('.add_contacts_close') as HTMLElement;
const saveGroup = document.querySelector('.add_groups_btn_save') as HTMLElement;
const popUp = document.querySelector('.del_popup') as HTMLElement;
const windowContacns = document.querySelector('.ul_group_main') as HTMLElement;
const stateText = document.querySelector('.state_text') as HTMLElement;
const alertMessage = document.querySelector('.alert') as HTMLElement;
const wrapper = document.querySelector('.wrapper') as HTMLElement;
const groupsMob = document.querySelector('.groups_mob') as HTMLElement;
const contactsMob = document.querySelector('.contacts_mob') as HTMLElement;
const addGroupsClose = document.querySelector('.add_groups_close_mob') as HTMLElement;
const addContClose = document.querySelector('.add_contacts_close_mob') as HTMLElement;


const allGroup: Group[] = [];
const oobjects: Contact[] = [];
const groupCollection: string[] = [];
let nameValue: string = '';


groupsMob.addEventListener('click', () => {
    openSidebar(groupsWrapper);
});

addGroupsClose.addEventListener('click', () => {
    closeSidebar(groupsWrapper);
});

contactsMob.addEventListener('click', () => {
    openSidebar(contactsWrapper);
});

addContClose.addEventListener('click', () => {
    closeSidebar(contactsWrapper);
});


function openSidebar(sidebar: HTMLElement): void {
    if (window.innerWidth < 500) {
        sidebar.style.transform = 'translateX(0)';
        sidebar.style.transition = 'ease-out 0.3s';
    } else {
        sidebar.style.transform = 'translateX(0)';
        sidebar.style.transition = 'ease-out 0.3s';
    }
}

function closeSidebar(sidebar: HTMLElement): void {
    if (window.innerWidth < 500) {
        sidebar.style.transform = 'translateX(100%)';
        sidebar.style.transition = 'ease-out 0.3s';
    } else {
        sidebar.style.transform = 'translateX(-100%)';
        sidebar.style.transition = 'ease-out 0.3s';
    }
}


openGroupContacts.addEventListener('click', () => {
    openSidebar(groupsWrapper);
    filter.style.display = 'flex';
});

closeGroupContacts.addEventListener('click', () => {
    closeSidebar(groupsWrapper);
    filter.style.display = 'none';
});

openContacts.addEventListener('click', () => {
    openSidebar(contactsWrapper);
    filter.style.display = 'flex';
});

closeContacts.addEventListener('click', () => {
    closeSidebar(contactsWrapper);
    filter.style.display = 'none';
});


function addFormGroup(): void {
    const contactsForm = document.createElement('div');
    contactsForm.classList.add('contact_item');
    contactsForm.innerHTML = `
        <input id="name_grupp" type="text" value="" placeholder="Введите название">
        <div class="del_contacts_form">
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.3" d="M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z" fill="black"/>
            </svg>
        </div>`;
    
    addContactsPanel.appendChild(contactsForm);
    
    getValue();
    
    const delFormGroup = contactsForm.querySelector('.del_contacts_form') as HTMLElement;
    delFormGroup.addEventListener('click', () => {
        delGroupForm();
        addContactBtn.addEventListener('click', addFormGroup);
    });
    
    addContactBtn.removeEventListener('click', addFormGroup);
}

addContactBtn.addEventListener('click', addFormGroup);

function getValue(): void {
    const name = document.querySelector('#name_grupp') as HTMLInputElement;
    name.addEventListener('input', (e: Event) => {
        nameValue = (e.target as HTMLInputElement).value;
    });
}

function delGroupForm(): void {
    const item = document.querySelector('.contact_item') as HTMLElement;
    if (item) {
        item.remove();
    }
}

function groupSave(name: string): void {
    const searchTerm = name.toLowerCase();
    const nameTolowerCase = allGroup.find(name => name.name.toLowerCase() === searchTerm);
    
    if (nameTolowerCase) {
        alert('такая группа уже есть');
    } else {
        const obj: Group = { name: name };
        allGroup.push(obj);
        addGroupToPanel();
        closeSidebar(groupsWrapper);
        filter.style.display = 'none';
    }
}


function addGroupToPanel(): void {
    const groupItem = document.createElement('li');
    groupItem.setAttribute('name', nameValue);
    groupItem.classList.add('group_item');
    groupItem.innerHTML = `
        <div class="group_name">${nameValue}</div>
        <div class="del_group_item">
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.3" d="M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z" fill="black"/>
            </svg>
        </div>`;
    
    addContactsPanel.appendChild(groupItem);
}


addContactsPanel.addEventListener('click', (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    delGroupItemHandler(target);
});


function delGroupItemHandler(e: HTMLElement): void {
    const delGroupItemElement = e.closest('.del_group_item') as HTMLElement;
    
    if (delGroupItemElement) {
        closeSidebar(groupsWrapper);
        popUp.style.display = 'flex';
        
        const confirmBtn = document.querySelector('.delgroup_confirm') as HTMLElement;
        const cancelBtn = document.querySelector('.cancel') as HTMLElement;
        const closPopUpBtn = document.querySelector('.clos_popup') as HTMLElement;
        
        cancelBtn.addEventListener('click', () => {
            popUp.style.display = 'none';
            openSidebar(groupsWrapper);
        });
        
        closPopUpBtn.addEventListener('click', () => {
            popUp.style.display = 'none';
            openSidebar(groupsWrapper);
        });
        
        confirmBtn.addEventListener('click', () => {
            const parent = e.closest('li') as HTMLLIElement;
            const name = parent.getAttribute('name') as string;
            const groupMain = document.getElementById(name) as HTMLElement;
            
            if (groupMain) {
                groupMain.remove();
            }
            
            
            for (let i = allGroup.length - 1; i >= 0; i--) {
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


saveGroup.addEventListener('click', () => {
    if (nameValue) {
        groupSave(nameValue);
        delGroupForm();
        addContactBtn.addEventListener('click', addFormGroup);
        nameValue = '';
    } else {
        alert('вы не ввели название');
    }
    
    populateGroupDropdown();
});


function addContact(name: string, phone: string, group: string): void {
    populateGroupDropdown();
    
    const nameInput = document.querySelector('#name') as HTMLInputElement;
    const phoneInput = document.querySelector('#phone') as HTMLInputElement;
    
    const errorOne = document.querySelector('.error_one') as HTMLElement;
    const errorTwo = document.querySelector('.error_two') as HTMLElement;
    
    if (name === '') {
        showError(errorOne, nameInput);
    } else {
        hideError(errorOne, nameInput);
    }
    
    if (phone === '') {
        showError(errorTwo, phoneInput);
    } else {
        hideError(errorTwo, phoneInput);
    }
    
    if (group === '' || group === null) {
        alert('Выберите или создайте группу');
    }
    
    if (phone !== '' && name !== '' && group !== null) {
        const newContact: Contact = { name: name, phone: phone, group: group };
        oobjects.push(newContact);
        showGroupMain(name, phone, group);
        
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
    }
}


function showError(err: HTMLElement, input: HTMLInputElement): void {
    err.style.display = 'block';
    input.style.transition = 'ease-out 0.3s';
    err.style.top = '0';
    err.style.marginBottom = '16px';
    err.style.transition = 'ease-out 0.3s';
    input.style.border = '1px solid red';
}

function hideError(err: HTMLElement, input: HTMLInputElement): void {
    err.style.display = 'block';
    err.style.top = '-25px';
    err.style.transition = 'ease-out 0.3s';
    err.style.marginBottom = '0';
    input.style.border = '1px solid transparent';
}


document.addEventListener('submit', (e: Event) => {
    e.preventDefault();
    const formElement = document.querySelector('.form_c') as HTMLFormElement;
    const formData = new FormData(formElement);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const group = formData.get('frisky-select') as string;
    
    addContact(name, phone, group);
});


const allOpenAcc = document.querySelector('.ul_group_main') as HTMLElement;
allOpenAcc.addEventListener('click', (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    
    if (target.classList.contains('group_main_arrow')) {
        const parent = target.closest('.group_item_main') as HTMLElement;
        const arrow = parent.querySelector('.group_main_arrow') as HTMLElement;
        
        parent.classList.toggle('active');
        arrow.classList.toggle('rotate');
    }
});


function showGroupMain(name: string, phone: string, group: string): void {
    const number = phone;
    const pattern = new RegExp(`(^\\d{${number.length % 10}})(\\d{3})(\\d{3})(\\d{2})(\\d{2}$)`);
    const formattedNumber = number.replace(pattern, '+$1 ($2) $3-$4-$5');
    
    const parentAttribute = group;
    
    if (groupCollection.includes(parentAttribute)) {
        const parentShowTwo = document.querySelector(`#${parentAttribute}>ul`) as HTMLElement;
        
        const itemContact = document.createElement('li');
        itemContact.innerHTML = `
            <div class="name_contact_item">${name}</div>
            <div class="buttons_group">
                <div class="phone_contact_item">${formattedNumber}</div>
                <div class="change_text">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect opacity="0.1" x="0.5" y="0.5" width="37" height="37" rx="5.5" stroke="black"/>
                    <g clip-path="url(#clip0_8846_282)">
                    <path opacity="0.3" d="M10 24.25V28H13.75L24.81 16.94L21.06 13.19L10 24.25ZM27.71 14.04C28.1 13.65 28.1 13.02 27.71 12.63L25.37 10.29C24.98 9.9 24.35 9.9 23.96 10.29L22.13 12.12L25.88 15.87L27.71 14.04Z" fill="black"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_8846_282">
                    <rect width="24" height="24" fill="white" transform="translate(7 7)"/>
                    </clipPath>
                    </defs>
                    </svg>
                </div>
                <div class="del_group_item">
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path opacity="0.3" d="M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z" fill="black"/>
                    </svg>
                </div>
            </div>
        `;
        
        parentShowTwo.appendChild(itemContact);
    } else {
        groupCollection.push(parentAttribute);
        
        const groupItem = document.createElement('div');
        groupItem.setAttribute('name', parentAttribute);
        groupItem.classList.add('group_item_main');
        groupItem.setAttribute('id', parentAttribute);
        groupItem.innerHTML = `
            <div class="heder_item_group_main">
                <div class="group_name_main">${parentAttribute}</div>
                <img class="group_main_arrow" src="./images/Keyboard arrow right.svg" alt="">
            </div>
            <ul class="item_main_group_ul"></ul>
        `;
        
        stateText.style.display = 'none';
        windowContacns.appendChild(groupItem);
        
        const parentShow = document.querySelector(`#${parentAttribute}>ul`) as HTMLElement;
        
        const itemContact = document.createElement('li');
        itemContact.classList.add('parrentAttribute');
        itemContact.innerHTML = `
            <div class="name_contact_item">${name}</div>
            <div class="buttons_group">
                <div class="phone_contact_item">${formattedNumber}</div>
                <div class="change_text">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect opacity="0.1" x="0.5" y="0.5" width="37" height="37" rx="5.5" stroke="black"/>
                    <g clip-path="url(#clip0_8846_282)">
                    <path opacity="0.3" d="M10 24.25V28H13.75L24.81 16.94L21.06 13.19L10 24.25ZM27.71 14.04C28.1 13.65 28.1 13.02 27.71 12.63L25.37 10.29C24.98 9.9 24.35 9.9 23.96 10.29L22.13 12.12L25.88 15.87L27.71 14.04Z" fill="black"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_8846_282">
                    <rect width="24" height="24" fill="white" transform="translate(7 7)"/>
                    </clipPath>
                    </defs>
                    </svg>
                </div>
                <div class="del_group_item">
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path opacity="0.3" d="M1.66664 17.3889C1.66664 18.55 2.61664 19.5 3.77775 19.5H12.2222C13.3833 19.5 14.3333 18.55 14.3333 17.3889V4.72222H1.66664V17.3889ZM4.26331 9.87333L5.75164 8.385L7.99997 10.6228L10.2378 8.385L11.7261 9.87333L9.48831 12.1111L11.7261 14.3489L10.2378 15.8372L7.99997 13.5994L5.7622 15.8372L4.27386 14.3489L6.51164 12.1111L4.26331 9.87333ZM11.6944 1.55556L10.6389 0.5H5.36108L4.30553 1.55556H0.611084V3.66667H15.3889V1.55556H11.6944Z" fill="black"/>
                    </svg>
                </div>
            </div>
        `;
        
        parentShow.appendChild(itemContact);
    }
    
    closeSidebar(contactsWrapper);
    filter.style.display = 'none';
    alertMessage.style.opacity = '1';
    
    const hideAlert = setTimeout(() => {
        alertMessage.style.opacity = '0';
    }, 1000);
}


wrapper.addEventListener('click', (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const delGroupItemElement = target.closest('.del_group_item') as HTMLElement;
    
    if (delGroupItemElement) {
        const itemCont = delGroupItemElement.closest('li') as HTMLLIElement;
        if (itemCont) {
            itemCont.remove();
        }
    }
});


function populateGroupDropdown(): void {
    const allOption = document.querySelectorAll('option');
    allOption.forEach((item, i) => {
        if (i !== 0) {
            item.remove();
        }
    });
    
    allGroup.forEach(item => {
        const select = document.getElementById('custom-select') as HTMLSelectElement;
        const option = document.createElement('option');
        option.textContent = item.name;
        option.setAttribute('value', item.name);
        select.appendChild(option);
    });
}