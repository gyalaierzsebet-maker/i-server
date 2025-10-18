const { createElement } = require("react");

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
    for (let row of data) {
        let tr = createElement("tr");
        for (let k in row) {
            let td = createAnyElement("td");
            td.innerHTML = row[k];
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
