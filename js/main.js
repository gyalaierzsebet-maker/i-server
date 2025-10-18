const { method } = require("lodash");
const { createElement } = require("react");
let keys = ["id", "name", "email"];

// get data from server. 
function getServerData(url) {
    let fetchOptions = {
        method: "GET",
        mode: "cors",
        cache: "no-cache"
    };
    return fetch(url, fetchOptions).then(
        Response => Response.json(),
        err => console.error(err)
    );
}
function startGetUsers(){
     getServerData("http://localhost:3000/users").then(
         data => fillDataTable(data, "userTable")
        );
}
document.querySelector("#getDataBtn").addEventListener("click" , startGetUsers);

function fillDataTable(data, tableId) {
    let table = document.querySelector('#${tableId}');
    if (!table) {
        console.error('Table "${tableId}" is  not found.');
        return;
    }
    
    let tBody = table.querySelector("tbody");
    tBody.innerHTML = '';
    let newRow = newUserRow();
    tBody.appendChild(newRow);

    for (let row of data) {
        let tr = createElement("tr");
        for (let k of keys) {
            let td = createAnyElement("td");
           let input = createAnyElement("input", {
            class: "form-control",
            value: row[k]
           });
           td.appendChild(input);
            tr.appendChild(td);
        }
        let btnGroup = createBtnGroup();
        tr.appendChild(btnGroup);
        tBody.appendChild(tr);
    }
}

function createAnyElement(name, attiributes) {
    let element = document.createElement(name);
    for (let k in attiributes) {
        element.setAttribute(k, attributes[k]);
    }
    return element;
}

function createBtnGroup() {
    let group = createAnyElement("div", { class: "btn btn-group" });
    let infoBtn = createAnyElement("button", { class: "btn btn-group", onclick: "getInfo(this)" });
    let delBtn = createAnyElement("button", { class: "btn btn-group" , onclick: "delRow(this)"});
    group.appendChild(infoBtn);
    group.appendChild(delBtn);

    let td = createAnyElement("td");
    td.appendChild(group);

    return td;
}

//----
//Delete

function delRow(btn){
    let tr = btn.parentElement.parentElement.parentElement;
    let id = tr.querySelector("td:first-child").innerHTML;
    let fetchOptions = {
        method : "DELETE",
        mode : "cors",
        cache : "no-cache"
    }
    fetch ('http://localhost:3000/users/${id}', fetchOptions).then(
        resp => resp.json(),
        err => console.error(err)
    ).then (
        data => {
startGetUsers();
        }
    );
     

}

//Create new user
function newUserRow(row){
    let tr = createAnyElement("tr");
    for (let k of keys) {
        let td = createAnyElement("td");
        let input = createAnyElement("input", {
            class : "form-control", 
            name : k 
        }

        );
        td.appendChild(input);
        tr.appendChild(td);

    }
    let newBtn = createAnyElement("button", {
        class : "btn btn-succes", 
        onclick: "creatUser(this)"
    }    );

    newBtn.innerHTML = '<i class="fa fa-plus-circle" aria-hidden="true"></i';
    let td = createAnyElement("td");
    td.appendChild(newBtn);
    tr.appendChild(td);
    return tr;
}

function createUser(btn) {
      let tr = btn.parentElement.parentElement;
      let data = getRowData(tr);
      delete data.id;
      let fetchOptions = {
        method: "POST",
        mode: "cors",
        cache: "no-cache", 
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      };
      fetchOptions('htttp://localhost:3000/users', fetchOptions).then (
        resp => resp.json(),
        err => console.error(err)
      ).then (
        data => startGetUsers()
      )
      ;
      };
      


function getRowData (tr){
    let inputs = tr.querySelectorAll("input.form-control");
    let data = {};
    for (let i=0; i<inputs.length; i++){
        data[inputs[i].name] = inputs[i].value;
    }
    return data;
}
    
function setRowData(btn){
    let tr = btn.parentElement.parentElement.parentElement;
    let data =getRowData(tr);
    let fetchOptions = {
        method: "PUT", 
        mode: "cors",
        cach: "no-cache",
        headers: {
            "Content-Type": "application/jssom"
        },
        body: JSON.stringify(data)
    };
    fetch('http://localhost:3000/users/${data.id}', fetchOptions).then(
        resp => resp.json(),
        err => console.error(err)
    ).then(
        data => startGetUsers()
    );
}